import Link from "next/link";
import { ArrowRight, Crown } from "lucide-react";
import PublicNavbar from "../components/PublicNavbar";
import styles from "./premiumPage.module.css";

export default function PremiumPage() {
  return (
    <main className={styles.page}>
      <PublicNavbar activePage="/premium" />

      <div className={styles.content}>
        <section className={styles.intro}>
          <p className={styles.eyebrow}>Premium</p>
          <h1>Enjoy music your way.</h1>
          <p>Upgrade for more control over your listening.</p>
        </section>

        <section className={styles.currentPlan} aria-label="Your current plan">
          <span>Your current plan</span>
          <strong>Spotify Free</strong>
        </section>

        <section className={styles.offer} aria-labelledby="premium-title">
          <div className={styles.offerIcon}><Crown aria-hidden="true" /></div>
          <div className={styles.offerContent}>
            <p className={styles.eyebrow}>More music, fewer limits</p>
            <h2 id="premium-title">Premium Plus</h2>
            <p>Listen without ads, download music, and play any song on demand.</p>
            <ul>
              <li>Ad-free listening</li>
              <li>Offline downloads</li>
              <li>Play songs in any order</li>
            </ul>
            <Link href="/signup" className={styles.upgradeButton}>
              Join Premium<ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
