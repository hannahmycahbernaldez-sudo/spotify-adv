"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./artistprofile.module.css";

export default function ArtistProfile({ artist }) {
  const [isFollowing, setIsFollowing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className={styles.page}>
    <div className={styles.contentLayout}>
    <main className={styles.main}>
    <Link href="/home" className={styles.backLink}> ← Back to home </Link>

    <section className={styles.hero} style={{ "--artist-accent": artist.accent }}>
        <div className={styles.heroImageWrap}>
          <img
          className={styles.heroImage}
          src={artist.image}
          alt={artist.name}
          />
          </div>

        <div className={styles.heroDetails}>
        <p className={styles.verified}>
        <span className={styles.verifiedMark} aria-hidden="true"> ✓ </span> Verified artist</p>

      <h1 className={styles.artistName}>
      <Link href={`/artistprofile/${artist.slug}`}> {artist.name} </Link> </h1>

      <p className={styles.listeners}> {artist.monthlyListeners} monthly listeners </p>

         <div className={styles.actions}>
          <button
            type="button"
                  className={styles.playButton}
                  onClick={() => setIsPlaying((playing) => !playing)}
                >
                  <span className={styles.playIcon} aria-hidden="true">
                    {isPlaying ? "Ⅱ" : "▶"}
                  </span>
                  {isPlaying ? "Pause" : "Play"}
                </button>

                <button
                  type="button"
                  className={`${styles.followButton} ${
                    isFollowing ? styles.following : ""
                  }`}
                  onClick={() => setIsFollowing((following) => !following)}
                >
                  {isFollowing ? "Following" : "Follow"}
                </button>

                <button
                  type="button"
                  className={styles.moreButton}
                  aria-label="More options"
                >
                  •••
             </button>
          </div>
          </div>
         </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Popular</h2>

            <div className={styles.songList}>
              {artist.popularSongs.map((song, index) => (
                <div className={styles.songRow} key={song.title}>
                  <span className={styles.trackNumber}>{index + 1}</span>

                  <img className={styles.songImage} src={song.image} alt="" />

                  <div className={styles.songDetails}>
                    <span className={styles.songTitle}>{song.title}</span>

                    <Link
                      className={styles.songArtist}
                      href={`/artistprofile/${artist.slug}`}
                    >
                      {artist.name}
                    </Link>
                  </div>

                  <span className={styles.streamCount}>{song.streams}</span>
                  <span className={styles.duration}>{song.duration}</span>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Discography</h2>

            <div className={styles.discography}>
              <div>
                <h3 className={styles.releaseGroupTitle}>Albums</h3>

                {artist.discography.albums.length > 0 ? (
                  <div className={styles.releaseGrid}>
                    {artist.discography.albums.map((item) => (
                      <article
                        className={styles.releaseCard}
                        key={`${item.title}-${item.year}`}
                      >
                        <img
                          className={styles.releaseImage}
                          src={item.image}
                          alt=""
                        />

                        <p className={styles.releaseType}>{item.type}</p>
                        <h4 className={styles.releaseTitle}>{item.title}</h4>
                        <p className={styles.releaseYear}>{item.year}</p>
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className={styles.emptyState}>No albums listed yet.</p>
                )}
              </div>

              <div>
                <h3 className={styles.releaseGroupTitle}>Singles</h3>

                {artist.discography.singles.length > 0 ? (
                  <div className={styles.releaseGrid}>
                    {artist.discography.singles.map((item) => (
                      <article
                        className={styles.releaseCard}
                        key={`${item.title}-${item.year}`}
                      >
                        <img
                          className={styles.releaseImage}
                          src={item.image}
                          alt=""
                        />

                        <p className={styles.releaseType}>{item.type}</p>
                        <h4 className={styles.releaseTitle}>{item.title}</h4>
                        <p className={styles.releaseYear}>{item.year}</p>
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className={styles.emptyState}>No singles listed yet.</p>
                )}
              </div>
            </div>
          </section>

          <section className={styles.aboutSection}>
            <h2 className={styles.sectionTitle}>About</h2>

            <div className={styles.aboutCard}>
              <p className={styles.bio}>{artist.bio}</p>

              <div className={styles.aboutStats}>
                <div>
                  <p className={styles.statLabel}>Monthly listeners</p>
                  <p className={styles.statValue}>{artist.monthlyListeners}</p>
                </div>

                <div>
                  <p className={styles.statLabel}>Top track</p>
                  <p className={styles.statValue}>
                    {artist.popularSongs[0]?.title || "No tracks yet"}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
