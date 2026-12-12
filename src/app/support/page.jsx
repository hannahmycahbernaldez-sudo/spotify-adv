import Link from "next/link";
import { ArrowUpRight, CircleHelp, Headphones, Laptop, UserRound } from "lucide-react";
import AuthAwareHomeLink from "../components/AuthAwareHomeLink";
import PublicNavbar from "../components/PublicNavbar";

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
    authAwareHome: true,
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
    <main className="min-h-screen bg-[#121212] text-white">
      <PublicNavbar activePage="/support" />

      <section className="relative grid min-h-[265px] place-items-center bg-[url('/niki.png')] bg-cover bg-[center_15%] px-6 py-[42px] text-center text-white">
        <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
        <div className="relative z-10 max-w-[720px]">
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#a4f5c1]">Spotify Support</p>
          <h1 className="m-0 text-[clamp(36px,5vw,52px)] font-semibold leading-tight tracking-[-0.045em]">How can we help?</h1>
          <p className="mt-3 text-base text-[#e5f6ec]">Find answers and get back to the music you love.</p>
        </div>
      </section>

      <section className="mx-auto w-[calc(100%-40px)] max-w-[1040px] py-[54px] pb-16 max-[700px]:w-[calc(100%-32px)] max-[700px]:max-w-[520px] max-[700px]:pt-[38px]">
        <div className="mb-[22px] flex items-center justify-between">
          <div>
            <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1ed760]">Help topics</p>
            <h2 className="m-0 text-[clamp(23px,3vw,30px)] font-semibold leading-tight tracking-[-0.035em]">What do you need help with?</h2>
          </div>
          <CircleHelp className="h-[31px] w-[31px] shrink-0 text-[#128447]" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 gap-4 min-[701px]:grid-cols-3">
          {topics.map(({ title, description, icon: Icon, href, authAwareHome, linkText }) => (
            <article
              className="flex min-h-[215px] flex-col items-start rounded-xl border border-[#303030] bg-[#1d1d1d] p-[22px] shadow-[0_4px_14px_rgb(0_0_0_/_18%)] max-[700px]:min-h-[190px]"
              key={title}
            >
              <span className="grid h-[42px] w-[42px] place-items-center rounded-full bg-[#173c27] text-[#1ed760]">
                <Icon className="h-[21px] w-[21px]" aria-hidden="true" />
              </span>
              <h3 className="mb-1.5 mt-4 text-[17px]">{title}</h3>
              <p className="mb-[18px] text-[13px] leading-[1.55] text-[#b3b3b3]">{description}</p>
              {authAwareHome ? (
                <AuthAwareHomeLink
                  className="mt-auto inline-flex items-center gap-[5px] text-[13px] font-semibold text-[#1ed760] no-underline hover:underline"
                >
                  {linkText}<ArrowUpRight className="h-[15px] w-[15px]" aria-hidden="true" />
                </AuthAwareHomeLink>
              ) : (
                <Link
                  className="mt-auto inline-flex items-center gap-[5px] text-[13px] font-semibold text-[#1ed760] no-underline hover:underline"
                  href={href}
                >
                  {linkText}<ArrowUpRight className="h-[15px] w-[15px]" aria-hidden="true" />
                </Link>
              )}
            </article>
          ))}
        </div>

        <section className="mt-[58px]">
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1ed760]">Quick answers</p>
          <h2 className="m-0 text-[clamp(23px,3vw,30px)] font-semibold leading-tight tracking-[-0.035em]">Frequently asked questions</h2>
          <div className="mt-[18px] border-t border-[#333]">
            {questions.map(({ question, answer, href, linkText, external }) => (
              <details className="border-b border-[#333] px-1 py-[18px]" key={question}>
                <summary className="cursor-pointer text-[15px] font-semibold hover:text-[#1ed760]">{question}</summary>
                <p className="mb-2.5 mt-3 text-[14px] leading-[1.6] text-[#b3b3b3]">{answer}</p>
                {external ? (
                  <a
                    className="inline-flex items-center gap-[5px] text-[13px] font-semibold text-[#1ed760] no-underline hover:underline"
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {linkText}<ArrowUpRight className="h-[15px] w-[15px]" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    className="inline-flex items-center gap-[5px] text-[13px] font-semibold text-[#1ed760] no-underline hover:underline"
                    href={href}
                  >
                    {linkText}<ArrowUpRight className="h-[15px] w-[15px]" aria-hidden="true" />
                  </Link>
                )}
              </details>
            ))}
          </div>
        </section>

        <section className="mt-12 flex items-center justify-between gap-6 rounded-[14px] bg-[#242424] px-[30px] py-[26px] max-[700px]:flex-col max-[700px]:items-start max-[700px]:p-6">
          <div className="[&>p]:text-[14px] [&>p]:text-[#b3b3b3]">
            <h2 className="mb-1.5 text-xl font-semibold">Still need a hand?</h2>
            <p>Visit Spotify’s official support center for more help and troubleshooting.</p>
          </div>
          <a
            className="inline-flex shrink-0 items-center gap-[7px] rounded-full bg-[#14843e] px-[18px] py-3 text-[13px] font-semibold text-white no-underline hover:bg-[#0c6a30]"
            href="https://support.spotify.com/"
            target="_blank"
            rel="noreferrer"
          >
            Get more help<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>
      </section>
    </main>
  );
}
