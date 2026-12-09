import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { sans } from "./fonts";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.33, 0, 0.2, 1);

const GREEN = "#0B4A35";
const GOLD = "#E2B44C";
const CREAM = "#F7F2E6";

const rise = (frame: number, start: number, dur: number) => ({
  opacity: interpolate(frame, [start, start + dur], [0, 1], { ...clamp, easing: ease }),
  transform: `translateY(${interpolate(frame, [start, start + dur], [30, 0], {
    ...clamp,
    easing: ease,
  })}px)`,
});

export type EndCardProps = {
  ctaTitle?: string;
  ctaHighlight?: string;
  ctaSub?: string;
  button?: string;
  store?: string;
};

export const EndCard: React.FC<EndCardProps> = ({
  ctaTitle = "Komen",
  ctaHighlight = "halal",
  ctaSub = "kalau kamu juga sedang berjuang dengan cara yang benar.",
  button = "Tanya Ustad AI, gratis",
  store = "Download di Play Store",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 0.3 * fps], [0, 1], clamp);
  const logoIn = spring({ frame: frame - 0.5 * fps, fps, config: { damping: 200 } });
  const pulse = 1 + 0.025 * Math.sin(Math.max(0, frame - 1.6 * fps) / 5);

  return (
    <AbsoluteFill
      style={{
        opacity: fadeIn,
        background: `radial-gradient(ellipse 90% 60% at 50% 45%, #136245 0%, ${GREEN} 45%, #05241A 100%)`,
        fontFamily: sans,
        color: CREAM,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 300,
          width: 900,
          textAlign: "center",
          ...rise(frame, 0.1 * fps, 0.6 * fps),
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.3 }}>
          {ctaTitle} <span style={{ color: GOLD }}>&ldquo;{ctaHighlight}&rdquo;</span>
        </div>
        <div style={{ fontSize: 44, fontWeight: 500, lineHeight: 1.45, marginTop: 18, opacity: 0.92 }}>
          {ctaSub}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: 120,
        }}
      >
        <Img
          src={staticFile("logo.jpeg")}
          style={{
            width: 300,
            height: 300,
            borderRadius: 72,
            boxShadow: `0 0 0 6px rgba(226,180,76,0.35), 0 30px 80px rgba(0,0,0,0.45)`,
            transform: `scale(${interpolate(logoIn, [0, 1], [0.7, 1])})`,
            opacity: logoIn,
          }}
        />
        <div style={{ fontSize: 88, fontWeight: 800, marginTop: 48, ...rise(frame, 0.8 * fps, 0.5 * fps) }}>
          Ustad AI
        </div>
        <div
          style={{
            fontSize: 38,
            fontWeight: 500,
            opacity: 0.85,
            marginTop: 8,
            ...rise(frame, 0.95 * fps, 0.5 * fps),
          }}
        >
          Jawaban berdasarkan kitab &amp; dalil
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 330,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 26,
          ...rise(frame, 1.2 * fps, 0.5 * fps),
        }}
      >
        <div
          style={{
            background: GOLD,
            color: "#1C1A12",
            fontSize: 48,
            fontWeight: 800,
            padding: "30px 72px",
            borderRadius: 999,
            transform: `scale(${pulse})`,
            boxShadow: "0 18px 50px rgba(0,0,0,0.35)",
          }}
        >
          {button}
        </div>
        <div style={{ fontSize: 34, fontWeight: 500, opacity: 0.8 }}>{store}</div>
      </div>
    </AbsoluteFill>
  );
};
