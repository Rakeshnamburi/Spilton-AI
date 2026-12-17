import Link from "next/link";
export default function NotFound() {
  return <main className="auth-page auth-single-page"><section className="auth-card"><p className="eyebrow">ERROR 404</p><h1>Page not found</h1><p className="muted">The page you are looking for does not exist or has moved.</p><Link className="primary-button" href="/">Go to Spilton AI</Link></section></main>;
}
