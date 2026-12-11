import { notFound } from "next/navigation";
import ArtistProfile from "../ArtistProfile";
import { allArtists, artistProfiles } from "../artistData";

export function generateStaticParams() {
  return allArtists.map(({ slug }) => ({ slug }));
}

export default async function Page({ params }) {
  const { slug } = await params;
  const artist = artistProfiles[slug];

  if (!artist) {
    notFound();
  }

  return <ArtistProfile artist={artist} />;
}
