import React from "react";
import { AbsoluteFill, Composition, Sequence } from "remotion";
import { Shot4 } from "./Shot4";
import { AyatCard } from "./AyatCard";
import { EndCard } from "./EndCard";
import { Episode } from "./Episode";
import {
  Episode as EpisodeData,
  episodeFrames,
  FPS as EP_FPS,
  HEIGHT,
  WIDTH,
} from "./episode-types";

const EMPTY_EPISODE: EpisodeData = {
  id: "kosong",
  title: "Kosong",
  createdAt: "",
  brief: { question: "", pattern: "", message: "", cta: "", character: "", format: "", synopsis: "" },
  shots: [],
  ending: {
    enabled: true,
    ayatAr: "",
    ayatId: "",
    surah: "",
    ctaTitle: "Komen",
    ctaHighlight: "halal",
    ctaSub: "",
    button: "Tanya Ustad AI, gratis",
    store: "Download di Play Store",
    ayatSec: 4,
    endSec: 3,
  },
};

const FPS = 24;
const AYAT_SEC = 4;
const END_SEC = 3;

// Kartu ayat lalu end card, dirender jadi satu klip penutup.
const Ending: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "black" }}>
    <Sequence durationInFrames={AYAT_SEC * FPS}>
      <AyatCard />
    </Sequence>
    <Sequence from={AYAT_SEC * FPS} durationInFrames={END_SEC * FPS}>
      <EndCard />
    </Sequence>
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* EP01 shot 4 uses seconds 1-6 of the 8 s Seedance clip. */}
      <Composition
        id="Shot4"
        component={Shot4}
        durationInFrames={5 * FPS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ trimStartSec: 1 }}
      />
      <Composition
        id="AyatCard"
        component={AyatCard}
        durationInFrames={AYAT_SEC * FPS}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="EndCard"
        component={EndCard}
        durationInFrames={END_SEC * FPS}
        fps={FPS}
        width={1080}
        height={1920}
      />
      {/* Full episode assembled from episode.json (used by the Studio dashboard). */}
      <Composition
        id="Episode"
        component={Episode}
        fps={EP_FPS}
        width={WIDTH}
        height={HEIGHT}
        durationInFrames={EP_FPS}
        defaultProps={{ episode: EMPTY_EPISODE, mediaBase: "http://localhost:4100" }}
        calculateMetadata={({ props }) => ({ durationInFrames: episodeFrames(props.episode) })}
      />
      <Composition
        id="Ending"
        component={Ending}
        durationInFrames={(AYAT_SEC + END_SEC) * FPS}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
