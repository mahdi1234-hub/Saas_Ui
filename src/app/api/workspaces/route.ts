import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { name } = await req.json();
    const workspace = await db.workspace.create({
      data: { name, userId },
    });
    return NextResponse.json(workspace);
  } catch (error) {
    console.error("Create workspace error:", error);
    return NextResponse.json({ error: "Failed to create workspace" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const workspaces = await db.workspace.findMany({
      where: { userId },
      include: { projects: true },
    });
    return NextResponse.json(workspaces);
  } catch (error) {
    console.error("Get workspaces error:", error);
    return NextResponse.json({ error: "Failed to get workspaces" }, { status: 500 });
  }
}
