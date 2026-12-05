import { auth, currentUser } from "@clerk/nextjs/server";
export default async function Dashboard() {
  const { isAuthenticated, redirectToSignIn, orgRole } = await auth();
  if (!isAuthenticated) return redirectToSignIn();
  const user = await currentUser();
  return (
    <main style={{ padding: 48 }}>
      <h1>Welcome back, {user?.firstName}</h1>
      <p>Your role: {orgRole}</p>
      <ul><li>Website redesign: 12 tasks open</li><li>Q4 launch: 4 tasks open</li></ul>
    </main>
  );
}
