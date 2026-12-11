import Link from "next/link";
import Image from "next/image";
import { Apple, ArrowDownToLine, Play, Smartphone } from "lucide-react";
import PublicNavbar from "../components/PublicNavbar";

const platforms = [
  {
    name: "App Store",
    detail: "Download on the",
    icon: Apple,
    href: "https://apps.apple.com/app/spotify-music-and-podcasts/id324684580",
  },
  {
    name: "Google Play",
    detail: "GET IT ON",
    icon: Play,
    href: "https://play.google.com/store/apps/details?id=com.spotify.music",
  },
  {
    name: "Microsoft Store",
    detail: "GET IT FROM",
    icon: Smartphone,
    href: "https://apps.microsoft.com/detail/9ncbcszsjrsb",
  },
];

export default function DownloadPage() {
  return (
    <main className="min-h-screen bg-white text-[#121212]">
      <div className="relative flex min-h-8 items-center justify-center gap-4 bg-[#1473e6] px-4 text-xs font-semibold text-white max-[640px]:justify-start max-[640px]:pr-[42px] max-[640px]:text-[10px]">
        <span>Music for every moment. Take Spotify with you.</span>
        <Link
          className="absolute right-6 text-xl leading-none text-white no-underline max-[640px]:right-3.5"
          href="/"
          aria-label="Close announcement"
        >
          ×
        </Link>
      </div>

      <PublicNavbar activePage="/download" />

      <section className="relative grid min-h-[430px] place-items-center overflow-hidden bg-[url('/ariana.png')] bg-cover bg-[center_42%] text-center text-white max-[640px]:min-h-[390px] max-[640px]:bg-[position:47%_center]">
        <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
        <div className="relative z-10 max-w-[700px] px-6 py-16 max-[640px]:px-[18px] max-[640px]:py-12">
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.13em] text-[#b7f5cb]">Your music, everywhere</p>
          <h1 className="m-0 text-[clamp(36px,5vw,54px)] font-semibold leading-tight tracking-[-0.04em]">Download Spotify</h1>
          <p className="my-3 mb-[26px] text-[clamp(16px,2vw,20px)] font-semibold">
            Play millions of songs and podcasts on your device.
          </p>
          <a
            className="inline-flex min-h-[62px] items-center gap-3 rounded-lg bg-[#111] px-[18px] py-2 text-left text-white no-underline transition-[background,transform] duration-150 hover:scale-[1.03] hover:bg-[#242424] motion-reduce:transition-none"
            href="#download-options"
          >
            <span className="grid h-8 w-8 place-items-center text-[#1ed760]">
              <ArrowDownToLine className="h-[27px] w-[27px]" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="text-[11px]">Download Spotify for</span>
              <strong className="text-xl leading-[1.1]">Windows</strong>
            </span>
          </a>
          <a
            className="mx-auto mt-3 block w-fit text-xs text-[#c6b7ff] underline"
            href="https://www.spotify.com/download/"
            target="_blank"
            rel="noreferrer"
          >
            Download directly from Spotify
          </a>
        </div>
      </section>

      <section
        className="flex min-h-[205px] flex-col items-center justify-center gap-6 px-5 py-9 text-center max-[640px]:gap-5"
        id="download-options"
      >
        <div>
          <h2 className="mb-2 text-[22px] font-semibold leading-tight tracking-[-0.03em]">Listen on mobile and tablet, too</h2>
          <p className="text-[14px] text-[#4b4b4b]">Take your favorite music and podcasts with you, wherever you go.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {platforms.map(({ name, detail, icon: Icon, href }) => (
            <a
              className="flex min-w-[145px] items-center gap-[9px] rounded-[5px] bg-[#080808] px-3 py-2 text-left text-white no-underline transition-transform hover:-translate-y-0.5 max-[640px]:min-w-[132px] max-[640px]:p-2"
              href={href}
              key={name}
              target="_blank"
              rel="noreferrer"
            >
              <Icon className="h-6 w-6 shrink-0" aria-hidden="true" />
              <span className="flex flex-col"><small className="text-[9px] leading-[1.2]">{detail}</small><strong className="text-[13px] leading-[1.25]">{name}</strong></span>
            </a>
          ))}
        </div>
      </section>

      <section
        className="flex min-h-[270px] items-center justify-between gap-8 overflow-hidden bg-[#352080] px-6 py-9 text-white min-[641px]:px-[10vw] max-[640px]:min-h-[350px] max-[640px]:flex-col max-[640px]:items-start max-[640px]:justify-center max-[640px]:gap-6"
        aria-label="Your music on every device"
      >
        <div className="max-w-[430px]">
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.13em] text-[#b7f5cb]">Made for your day</p>
          <h2 className="mb-3 text-[clamp(27px,4vw,42px)] font-semibold leading-[1.05] tracking-[-0.04em]">Good music goes wherever you go.</h2>
          <p className="text-[15px] text-[#e4d9ff]">Find your next favorite and bring your playlists along.</p>
        </div>
        <div className="flex shrink-0 items-center gap-3.5 -rotate-[7deg] self-center" aria-hidden="true">
          <Image
            className="aspect-square w-[clamp(95px,13vw,155px)] rounded-[14px] border-[5px] border-white/85 object-cover shadow-[0_14px_35px_rgb(0_0_0_/_28%)]"
            src="/jenniee.png"
            alt=""
            width={155}
            height={155}
          />
          <Image
            className="aspect-square w-[clamp(95px,13vw,155px)] translate-y-[-28px] rotate-[8deg] rounded-[14px] border-[5px] border-white/85 object-cover shadow-[0_14px_35px_rgb(0_0_0_/_28%)]"
            src="/SHEAN.png"
            alt=""
            width={155}
            height={155}
          />
          <Image
            className="aspect-square w-[clamp(95px,13vw,155px)] translate-y-[18px] rotate-[15deg] rounded-[14px] border-[5px] border-white/85 object-cover shadow-[0_14px_35px_rgb(0_0_0_/_28%)]"
            src="/taylor.png"
            alt=""
            width={155}
            height={155}
          />
        </div>
      </section>
    </main>
  );
}
