import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-28">
      <h1>Page not found</h1>
      <p className="mb-8 mt-5 text-muted">This page may have moved.</p>
      <Link href="/" className="btn">Go to the homepage</Link>
    </div>
  );
}
