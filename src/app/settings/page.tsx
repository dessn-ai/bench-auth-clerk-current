import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { sessionFromAuth } from "@/lib/session";
export default async function Settings() {
  const session = sessionFromAuth(await auth());
  if (!session) redirect("/sign-in");
  return (<main style={{ padding: 48 }}><h1>Settings</h1><p>Organization {session.orgId}, signed in as {session.role}.</p></main>);
}
