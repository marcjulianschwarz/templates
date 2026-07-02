import { YouTubeEmbed } from "./component";

/** YouTubeEmbed concept — responsive, token-framed 16:9 video. */
export default function YouTubeEmbedPreview() {
  return (
    <div className="max-w-xl">
      <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Sample video" />
    </div>
  );
}
