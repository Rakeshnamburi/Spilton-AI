import Link from "next/link";
import { redirect } from "next/navigation";
import { Bot, Code2, FileText, GraduationCap, ListChecks, ShieldCheck } from "lucide-react";
import { getSession } from "@/lib/backend";
import "./home.css";

export const dynamic = "force-dynamic";

const features = [
  { icon: Bot, title: "Ask anything", text: "Quick answers for simple questions and a more careful mode for harder ones." },
  { icon: FileText, title: "Work with your documents", text: "Upload PDF, TXT or DOCX files and get answers that cite the source passage." },
  { icon: Code2, title: "Get help with code", text: "Explanations, examples and debugging help in the same conversation." },
  { icon: GraduationCap, title: "Plan your preparation", text: "Choose a target exam, record progress and see which topics need attention." },
  { icon: ListChecks, title: "Practise with mock tests", text: "Timed practice with scoring and review of every attempt." },
  { icon: ShieldCheck, title: "Your own account", text: "Sign in with email or Google. Your conversations and uploads stay with your account." },
];

export default async function Home() {
  const { user } = await getSession();
  if (user) redirect("/chat");
  return <div className="home">
    <header className="home-header">
      <Link href="/" className="home-logo" aria-label="Spilton AI home" />
      <nav aria-label="Account"><Link href="/login">Sign in</Link><Link href="/register" className="home-button">Get started</Link></nav>
    </header>
    <main>
      <section className="home-hero">
        <p className="eyebrow">YOUR INTELLIGENT WORKSPACE</p>
        <h1>Learn, research and prepare with clarity.</h1>
        <p>Spilton AI brings chat, document research, coding help and government-exam preparation into one workspace.</p>
        <div><Link href="/register" className="home-button">Create your account</Link><Link href="/login" className="home-button home-button-plain">I already have an account</Link></div>
      </section>
      <section className="home-features" aria-label="What you can do">
        {features.map(({ icon: Icon, title, text }) => <article key={title}><Icon aria-hidden="true" /><h2>{title}</h2><p>{text}</p></article>)}
      </section>
    </main>
    <footer className="home-footer">Spilton AI · AI can make mistakes, so check important information.</footer>
  </div>;
}
