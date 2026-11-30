import Link from "next/link";
import { ArrowUpRight, CircleHelp, Headphones, Laptop, UserRound } from "lucide-react";
import styles from "./support.module.css";

const topics = [
  {
    title: "Account & profile",
    description: "Login help, profile settings, and keeping your account secure.",
    icon: UserRound,
    href: "/login",
    linkText: "Go to login",
  },
  {
    title: "App & devices",
    description: "Get Spotify set up on your computer, phone, or tablet.",
    icon: Laptop,
    href: "/download",
    linkText: "View downloads",
  },
  {
    title: "Listening help",
    description: "Find your way around music, playlists, and podcasts.",
    icon: Headphones,
    href: "/",
    linkText: "Browse Spotify",
  },
];

const questions = [
  {
    question: "How do I download Spotify?",
    answer: "Visit the Download page to find Spotify for desktop, phone, and tablet.",
    href: "/download",
    linkText: "Go to downloads",
  },
  {
    question: "I can’t log in to my account. What should I do?",
    answer: "Check that your login details are correct, or use the password reset option.",
    href: "/forgot-password",
    linkText: "Reset your password",
  },
  {
    question: "Where can I get more help?",
    answer: "Visit the official Spotify Support site for troubleshooting and additional help.",
    href: "https://support.spotify.com/",
    linkText: "Visit Spotify Support",
    external: true,
  },
];

export default function SupportPage() {
  return (
    <main className={styles.page}>
      <header className={styles.navbar}>
        <Link href="/" className={styles.brand} aria-label="Spotify home">
          <img src="/spotify.png" alt="" />
          <span>Spotify</span>
        </Link>
        <nav className={styles.navLinks} aria-label="Main navigation">
          <Link href="/download">Download</Link>
          <Link href="/support" aria-current="page">Support</Link>
        </nav>
        <Link href="/login" className={styles.loginLink}>Log in</Link>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>Spotify Support</p>
          <h1>How can we help?</h1>
          <p>Find answers and get back to the music you love.</p>
        </div>
      </section>

      <section className={styles.content}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>Help topics</p>
            <h2>What do you need help with?</h2>
          </div>
          <CircleHelp aria-hidden="true" />
        </div>

        <div className={styles.topicGrid}>
          {topics.map(({ title, description, icon: Icon, href, linkText }) => (
            <article className={styles.topicCard} key={title}>
              <span className={styles.topicIcon}><Icon aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <Link href={href}>{linkText}<ArrowUpRight aria-hidden="true" /></Link>
            </article>
          ))}
        </div>

        <section className={styles.faqSection}>
          <p className={styles.eyebrow}>Quick answers</p>
          <h2>Frequently asked questions</h2>
          <div className={styles.faqList}>
            {questions.map(({ question, answer, href, linkText, external }) => (
              <details className={styles.faqItem} key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
                {external ? (
                  <a href={href} target="_blank" rel="noreferrer">
                    {linkText}<ArrowUpRight aria-hidden="true" />
                  </a>
                ) : (
                  <Link href={href}>{linkText}<ArrowUpRight aria-hidden="true" /></Link>
                )}
              </details>
            ))}
          </div>
        </section>

        <section className={styles.contact}>
          <div>
            <h2>Still need a hand?</h2>
            <p>Visit Spotify’s official support center for more help and troubleshooting.</p>
          </div>
          <a href="https://support.spotify.com/" target="_blank" rel="noreferrer">
            Get more help<ArrowUpRight aria-hidden="true" />
          </a>
        </section>
      </section>
    </main>
  );
}
