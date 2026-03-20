import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getGroqClient, MODELS } from "@/lib/groq";
import { generateEmbedding, chunkText } from "@/lib/embeddings";
import { getIndex } from "@/lib/pinecone";
import { detectFileType, extractTextFromFile } from "@/lib/file-parser";
import { db } from "@/lib/db";

export const maxDuration = 60;

interface FileData {
  name: string;
  mimeType: string;
  base64: string;
  extractedText?: string;
  type: string;
}

async function getRelevantContext(query: string, namespace: string): Promise<string[]> {
  try {
    const queryEmbedding = await generateEmbedding(query);
    const index = getIndex();
    const results = await index.namespace(namespace).query({
      vector: queryEmbedding,
      topK: 5,
      includeMetadata: true,
    });
    return (
      results.matches
        ?.filter((m) => (m.score || 0) > 0.3)
        .map((m) => (m.metadata?.text as string) || "") || []
    );
  } catch (error) {
    console.error("Error querying Pinecone:", error);
    return [];
  }
}

async function storeDocumentInPinecone(text: string, filename: string, namespace: string): Promise<void> {
  try {
    const chunks = chunkText(text, 500, 100);
    const index = getIndex();
    const vectors = await Promise.all(
      chunks.map(async (chunk, i) => {
        const embedding = await generateEmbedding(chunk);
        return {
          id: `${filename}-chunk-${i}-${Date.now()}`,
          values: embedding,
          metadata: { text: chunk, filename, chunkIndex: i },
        };
      })
    );
    for (let i = 0; i < vectors.length; i += 100) {
      const batch = vectors.slice(i, i + 100);
      await index.namespace(namespace).upsert({ records: batch });
    }
  } catch (error) {
    console.error("Error storing in Pinecone:", error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const formData = await request.formData();
    const message = formData.get("message") as string;
    const chatId = formData.get("chatId") as string;
    const sessionId = (formData.get("sessionId") as string) || "default";
    const historyStr = formData.get("history") as string;
    const history = historyStr ? JSON.parse(historyStr) : [];

    const files: FileData[] = [];
    const fileEntries = formData.getAll("files");

    for (const entry of fileEntries) {
      if (entry instanceof File) {
        const buffer = Buffer.from(await entry.arrayBuffer());
        const fileType = detectFileType(entry.name, entry.type);
        const fileData: FileData = {
          name: entry.name,
          mimeType: entry.type,
          base64: buffer.toString("base64"),
          type: fileType,
        };
        if (fileType === "pdf" || fileType === "docx") {
          const text = await extractTextFromFile(buffer, fileType);
          if (text) {
            fileData.extractedText = text;
            await storeDocumentInPinecone(text, entry.name, sessionId);
          }
        }
        files.push(fileData);
      }
    }

    const groq = getGroqClient();
    const hasImages = files.some((f) => f.type === "image");
    const needsVision = hasImages;
    const modelToUse = needsVision ? MODELS.vision : MODELS.text;

    let ragContext = "";
    const textFiles = files.filter((f) => f.extractedText);
    if (textFiles.length > 0 || message) {
      const contextChunks = await getRelevantContext(message, sessionId);
      if (contextChunks.length > 0) {
        ragContext = `\n\nRelevant context from uploaded documents:\n${contextChunks.join("\n---\n")}`;
      }
    }

    type GroqMessage = {
      role: "system" | "user" | "assistant";
      content: string | Array<{ type: string; text?: string; image_url?: { url: string } }>;
    };

    const messages: GroqMessage[] = [
      {
        role: "system",
        content: `You are a powerful multimodal AI assistant that can analyze documents, images, and videos. You provide detailed, accurate responses based on the content shared with you. When documents are uploaded, you have access to their extracted text content. When images are shared, you can see and analyze them. Be helpful, thorough, and precise in your responses.${ragContext}`,
      },
    ];

    for (const msg of history.slice(-10)) {
      messages.push({ role: msg.role as "user" | "assistant", content: msg.content });
    }

    if (needsVision) {
      const content: Array<{ type: string; text?: string; image_url?: { url: string } }> = [];
      let textContent = message || "";
      for (const file of textFiles) {
        textContent += `\n\n[Content from ${file.name}]:\n${file.extractedText?.substring(0, 3000)}`;
      }
      if (textContent) content.push({ type: "text", text: textContent });
      for (const file of files) {
        if (file.type === "image") {
          content.push({ type: "image_url", image_url: { url: `data:${file.mimeType};base64,${file.base64}` } });
        }
      }
      messages.push({ role: "user", content });
    } else {
      let textContent = message || "";
      for (const file of textFiles) {
        textContent += `\n\n[Content from ${file.name}]:\n${file.extractedText?.substring(0, 4000)}`;
      }
      messages.push({ role: "user", content: textContent });
    }

    const completion = await groq.chat.completions.create({
      model: modelToUse,
      messages: messages as Parameters<typeof groq.chat.completions.create>[0]["messages"],
      temperature: 0.7,
      max_tokens: 4096,
    });

    const responseContent = completion.choices[0]?.message?.content || "I could not generate a response.";

    // Save messages to DB if chatId provided
    if (chatId) {
      await db.message.createMany({
        data: [
          { role: "user", content: message, chatId, files: files.length > 0 ? files.map(f => ({ name: f.name, type: f.type })) : undefined },
          { role: "assistant", content: responseContent, model: modelToUse, chatId },
        ],
      });
    }

    return NextResponse.json({
      content: responseContent,
      model: modelToUse,
      filesProcessed: files.map((f) => ({ name: f.name, type: f.type, hasText: !!f.extractedText })),
    });
  } catch (error: unknown) {
    console.error("Chat API error:", error);
    const errMsg = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: "Failed to process request", details: errMsg }, { status: 500 });
  }
}
