import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Video } from "@remotion/media";
import { AyatCard } from "./AyatCard";
import { EndCard } from "./EndCard";
import { sans } from "./fonts";
import {
  Episode as EpisodeData,
  FPS,
  Shot,
  shotReady,
  shotSeconds,
} from "./episode-types";

export type EpisodeProps = {
  episode: EpisodeData;
  /** Origin that serves /media/<project-relative path>. "" in the browser. */
  mediaBase: string;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const mediaUrl = (base: string, file: string) =>
  `${base}/media/${file.split("/").map(encodeURIComponent).join("/")}`;

const Caption: React.FC<{ text: string; highlight?: boolean }> = ({ text, highlight }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!text.trim()) return null;
  const opacity = interpolate(frame, [0, 0.25 * fps], [0, 1], clamp);
  const y = interpolate(frame, [0, 0.25 * fps], [16, 0], clamp);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center" }}>
      <div
        style={{
          marginBottom: 360,
          width: 920,
          textAlign: "center",
          fontFamily: sans,
          fontWeight: 800,
          fontSize: 68,
          lineHeight: 1.22,
          color: highlight ? "#FFD84A" : "#FFFFFF",
          WebkitTextStroke: "10px #000",
          paintOrder: "stroke fill",
          textShadow: "0 6px 24px rgba(0,0,0,0.55)",
          opacity,
          transform: `translateY(${y}px)`,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

const StillShot: React.FC<{ src: string; zoom: "in" | "out" }> = ({ src, zoom }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const [a, b] = zoom === "in" ? [1, 1.12] : [1.12, 1];
  const scale = interpolate(frame, [0, durationInFrames], [a, b], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Img
        src={src}
        style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${scale})` }}
      />
    </AbsoluteFill>
  );
};

const volumeFor = (mode?: string) => (mode === "mute" ? 0 : mode === "low" ? 0.25 : 1);

const ShotView: React.FC<{ shot: Shot; base: string }> = ({ shot, base }) => {
  if (shot.type === "still") {
    return <StillShot src={mediaUrl(base, shot.selectedImage!)} zoom={shot.stillZoom ?? "in"} />;
  }
  const take = shot.takes.find((t) => t.file === shot.selectedTake);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Video
        src={mediaUrl(base, shot.selectedTake!)}
        trimBefore={Math.round(shot.trimIn * FPS)}
        trimAfter={Math.round(shot.trimOut * FPS)}
        volume={volumeFor(take?.audio)}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </AbsoluteFill>
  );
};

export const Episode: React.FC<EpisodeProps> = ({ episode, mediaBase }) => {
  const shots = episode.shots.filter(shotReady);
  let cursor = 0;
  const seqs = shots.map((shot) => {
    const dur = Math.max(1, Math.round(shotSeconds(shot) * FPS));
    const from = cursor;
    cursor += dur;
    return { shot, from, dur };
  });
  const e = episode.ending;
  const ayatF = Math.round(e.ayatSec * FPS);
  const endF = Math.round(e.endSec * FPS);

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {seqs.map(({ shot, from, dur }) => (
        <Sequence key={shot.id} from={from} durationInFrames={dur} name={shot.title}>
          <ShotView shot={shot} base={mediaBase} />
          <Caption text={shot.screenText} highlight={shot.highlight} />
        </Sequence>
      ))}
      {e.enabled && (
        <>
          <Sequence from={cursor} durationInFrames={ayatF} name="Kartu ayat">
            <AyatCard ayatAr={e.ayatAr} ayatId={e.ayatId} surah={e.surah} />
          </Sequence>
          <Sequence from={cursor + ayatF} durationInFrames={endF} name="End card">
            <EndCard
              ctaTitle={e.ctaTitle}
              ctaHighlight={e.ctaHighlight}
              ctaSub={e.ctaSub}
              button={e.button}
              store={e.store}
            />
          </Sequence>
        </>
      )}
      {episode.music?.file && (
        <Audio src={mediaUrl(mediaBase, episode.music.file)} volume={episode.music.volume} />
      )}
    </AbsoluteFill>
  );
};
