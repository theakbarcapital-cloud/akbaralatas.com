import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { arabic, sans, serif } from "./fonts";

// QS. Ath-Thalaq: 2–3 (potongan). Wajib dicek ustadz sebelum tayang.
const AYAT_AR = "وَمَن يَتَّقِ ٱللَّهَ يَجْعَل لَّهُۥ مَخْرَجًا ۝ وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ";
const AYAT_ID =
  "“Barangsiapa bertakwa kepada Allah, niscaya Dia akan membukakan jalan keluar baginya, dan memberinya rezeki dari arah yang tidak disangka‑sangka.”";
const SURAH = "QS. Ath-Thalaq: 2–3";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.33, 0, 0.2, 1);

const reveal = (frame: number, start: number, dur: number) => ({
  opacity: interpolate(frame, [start, start + dur], [0, 1], { ...clamp, easing: ease }),
  transform: `translateY(${interpolate(frame, [start, start + dur], [24, 0], {
    ...clamp,
    easing: ease,
  })}px)`,
});

export type AyatCardProps = { ayatAr?: string; ayatId?: string; surah?: string };

export const AyatCard: React.FC<AyatCardProps> = ({
  ayatAr = AYAT_AR,
  ayatId = AYAT_ID,
  surah = SURAH,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 0.4 * fps, durationInFrames],
    [1, 0],
    clamp,
  );
  const glow = interpolate(frame, [0, durationInFrames], [0.9, 1.1]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0D0A06",
        justifyContent: "center",
        alignItems: "center",
        opacity: fadeOut,
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 70% 45% at 50% 48%, rgba(217,169,58,0.16), rgba(13,10,6,0) 70%)",
          transform: `scale(${glow})`,
        }}
      />
      <div
        style={{
          width: 880,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 56,
        }}
      >
        <div
          style={{
            ...reveal(frame, 0.1 * fps, 0.8 * fps),
            fontFamily: arabic,
            fontSize: 74,
            lineHeight: 1.9,
            color: "#E9C877",
            direction: "rtl",
          }}
        >
          {ayatAr}
        </div>
        <div
          style={{
            ...reveal(frame, 0.2 * fps, 0.5 * fps),
            width: 120,
            height: 3,
            background: "#D9A93A",
            opacity: interpolate(frame, [0.5 * fps, 1 * fps], [0, 0.7], clamp),
          }}
        />
        <div
          style={{
            ...reveal(frame, 0.7 * fps, 0.8 * fps),
            fontFamily: serif,
            fontStyle: "italic",
            fontSize: 56,
            lineHeight: 1.5,
            color: "#F4ECDA",
          }}
        >
          {ayatId}
        </div>
        <div
          style={{
            ...reveal(frame, 1.3 * fps, 0.6 * fps),
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 36,
            letterSpacing: 4,
            color: "#B9A57A",
            textTransform: "uppercase",
          }}
        >
          {surah}
        </div>
      </div>
    </AbsoluteFill>
  );
};
