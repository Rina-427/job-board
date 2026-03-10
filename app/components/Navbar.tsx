import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "20px", padding: "20px" }}>
      <Link href="/home">Home</Link>
      <Link href="/login">Login</Link>
      <Link href="/profile">Profile</Link>
      <Link href="/dashboard">Dashboard</Link>
    </nav>
  );
}