import Link from "next/link";
export default function Home() {
  return (<main style={{ padding: 48 }}><h1>Acme console</h1><p>Track your team's projects.</p><Link href="/dashboard">Open the dashboard</Link></main>);
}
