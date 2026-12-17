"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return <main className="auth-page auth-single-page"><section className="auth-card"><h1>Something went wrong</h1><p className="muted" role="alert">The page could not be shown. Your saved work is not affected. Please try again.</p><button className="primary-button" onClick={() => reset()}>Try again</button><p className="auth-switch"><Link href="/">Back to home</Link></p></section></main>;
}
