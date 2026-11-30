import Link from "next/link";
import { Apple, ArrowDownToLine, Play, Smartphone } from "lucide-react";
import styles from "./download.module.css";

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
    <main className={styles.page}>
      <div className={styles.announcement}>
        <span>Music for every moment. Take Spotify with you.</span>
        <Link href="/" aria-label="Close announcement">×</Link>
      </div>

      <header className={styles.navbar}>
        <Link href="/" className={styles.brand} aria-label="Spotify home">
          <img src="/spotify.png" alt="" />
          <span>Spotify</span>
        </Link>
        <nav className={styles.navLinks} aria-label="Main navigation">
          <Link href="/premium">Premium plans</Link>
          <Link href="/support">Support</Link>
          <a href="#download-options" aria-current="page">Download</a>
        </nav>
        <Link href="/login" className={styles.profileLink}>Log in</Link>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>Your music, everywhere</p>
          <h1>Download Spotify</h1>
          <p className={styles.heroDescription}>
            Play millions of songs and podcasts on your device.
          </p>
          <a className={styles.storeButton} href="#download-options">
            <span className={styles.storeIcon}><ArrowDownToLine aria-hidden="true" /></span>
            <span>
              <span className={styles.storeCaption}>Download Spotify for</span>
              <strong>Windows</strong>
            </span>
          </a>
          <a
            className={styles.directLink}
            href="https://www.spotify.com/download/"
            target="_blank"
            rel="noreferrer"
          >
            Download directly from Spotify
          </a>
        </div>
      </section>

      <section className={styles.mobileSection} id="download-options">
        <div className={styles.mobileIntro}>
          <h2>Listen on mobile and tablet, too</h2>
          <p>Take your favorite music and podcasts with you, wherever you go.</p>
        </div>
        <div className={styles.platforms}>
          {platforms.map(({ name, detail, icon: Icon, href }) => (
            <a
              className={styles.platformBadge}
              href={href}
              key={name}
              target="_blank"
              rel="noreferrer"
            >
              <Icon aria-hidden="true" />
              <span><small>{detail}</small><strong>{name}</strong></span>
            </a>
          ))}
        </div>
      </section>

      <section className={styles.promo} aria-label="Your music on every device">
        <div className={styles.promoCopy}>
          <p className={styles.eyebrow}>Made for your day</p>
          <h2>Good music goes wherever you go.</h2>
          <p>Find your next favorite and bring your playlists along.</p>
        </div>
        <div className={styles.albumStack} aria-hidden="true">
          <img src="/jenniee.png" alt="" />
          <img src="/SHEAN.png" alt="" />
          <img src="/taylor.png" alt="" />
        </div>
      </section>
    </main>
  );
}
