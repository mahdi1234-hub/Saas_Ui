import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";

export default async function Home() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const workspace = await db.workspace.findFirst({
    where: { userId },
    include: { projects: true },
  });

  if (!workspace) redirect("/onboarding");

  const project = workspace.projects[0];
  if (!project) redirect("/onboarding");

  redirect(`/workspace/${workspace.id}/project/${project.id}/monitoring`);
}
