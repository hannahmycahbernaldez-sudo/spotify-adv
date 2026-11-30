import ArtistProfile from "../ArtistProfile";
import { artistProfiles } from "../artistData";

export default function Page() {
  return <ArtistProfile artist={artistProfiles["silent-sanctuary"]} />;
}
