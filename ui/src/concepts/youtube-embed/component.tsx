interface YouTubeEmbedProps {
  /** The video id, e.g. "dQw4w9WgXcQ" (not the full URL). */
  videoId: string;
  title?: string;
  className?: string;
}

/**
 * A responsive YouTube embed: a 16:9 iframe framed by a token-driven surface.
 * Height is capped so it never dominates the viewport. Colors, radius and
 * padding come from tokens, so it reskins with the theme.
 */
export function YouTubeEmbed({
  videoId,
  title,
  className = "",
}: YouTubeEmbedProps) {
  return (
    <div
      className={`rounded-ui-n bg-ui-surface-sunken p-ui-s ${className}`.trim()}
    >
      {/* 16:9 ratio, capped so it never dominates the viewport. */}
      <div className="aspect-video max-h-[60vh]">
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title ?? "YouTube video player"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="rounded-ui-s border-0"
        ></iframe>
      </div>
    </div>
  );
}
