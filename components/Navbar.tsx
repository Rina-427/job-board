import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <Link href="/jobs" style={{ marginRight: "10px" }}>
        求人一覧
      </Link>

      <Link href="/jobs/new">
        求人投稿
      </Link>
    </nav>
  );
}