import Link from "next/link";
import Image from "next/image";
import styles from "./publicNavbar.module.css";

const links = [
  { href: "/premium", label: "Premium" },
  { href: "/support", label: "Support" },
  { href: "/download", label: "Download" },
];

export default function PublicNavbar({ activePage }) {
  return (
    <header className={styles.navbar}>
      <Link href="/" className={styles.brand} aria-label="Spotify home">
        <Image src="/spotify.png" alt="" width={40} height={40} />
        <span>Spotify</span>
      </Link>

      <nav className={styles.navLinks} aria-label="Main navigation">
        {links.map(({ href, label }) => (
          <Link
            href={href}
            key={href}
            className={styles.navLink}
            aria-current={activePage === href ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
