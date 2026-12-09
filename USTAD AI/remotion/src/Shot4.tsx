import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Video } from "@remotion/media";
import track from "../public/shot4_track.json";

type Box = { x: number; y: number; w: number; h: number };

export type Shot4Props = {
  /** Seconds to skip at the start of the Seedance clip. */
  trimStartSec: number;
};

// Mockup images are 1080x1933. The ayat + rujukan block sits around this
// fraction of the mockup height; the zoom aims there.
const MOCKUP_W = 1080;
const MOCKUP_H = 1933;
const AYAT_FOCUS_Y = 0.5;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.45, 0, 0.25, 1);

export const Shot4: React.FC<Shot4Props> = ({ trimStartSec }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Map source-video pixels to the output canvas (video is drawn "cover").
  const srcW = track.width;
  const srcH = track.height;
  const s = Math.max(width / srcW, height / srcH);
  const offX = (width - srcW * s) / 2;
  const offY = (height - srcH * s) / 2;
  // The tracker box includes some screen glow, so shrink it slightly to sit
  // inside the phone bezel.
  const INSET_X = 0.05;
  const INSET_Y = 0.025;
  const toOut = (b: Box): Box => ({
    x: offX + (b.x + b.w * INSET_X) * s,
    y: offY + (b.y + b.h * INSET_Y) * s,
    w: b.w * (1 - 2 * INSET_X) * s,
    h: b.h * (1 - 2 * INSET_Y) * s,
  });

  const srcFrame = Math.min(
    track.frames.length - 1,
    Math.round(frame + trimStartSec * track.fps),
  );
  const box = toOut(track.frames[srcFrame] as Box);
  const first = toOut(track.frames[Math.round(trimStartSec * track.fps)] as Box);

  // 1) Whole-frame punch-in toward the phone so the screen becomes readable.
  const punch = interpolate(frame, [0.4 * fps, 3.6 * fps], [1, 1.9], {
    ...clamp,
    easing: ease,
  });
  const originX = first.x + first.w / 2;
  const originY = first.y + first.h * 0.45;

  // 2) Answer appears at 1s (typing -> full answer).
  const answer = interpolate(frame, [1 * fps, 1.25 * fps], [0, 1], clamp);

  // 3) Inside the screen, zoom toward the ayat block.
  // Kept very small: a bigger zoom crops the chat bubbles at the screen edges.
  const innerZoom = interpolate(frame, [1.6 * fps, 4 * fps], [1, 1.04], {
    ...clamp,
    easing: ease,
  });
  const mockupH = (MOCKUP_H / MOCKUP_W) * box.w;

  const screen: React.CSSProperties = {
    position: "absolute",
    left: box.x,
    top: box.y,
    width: box.w,
    height: box.h,
    overflow: "hidden",
    borderRadius: box.w * 0.11,
    mixBlendMode: "multiply",
  };
  const inner: React.CSSProperties = {
    position: "absolute",
    left: 0,
    top: 0,
    width: box.w,
    height: mockupH,
    transformOrigin: `50% ${AYAT_FOCUS_Y * 100}%`,
    transform: `scale(${innerZoom})`,
  };
  const img: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <AbsoluteFill
        style={{
          transformOrigin: `${originX}px ${originY}px`,
          transform: `scale(${punch})`,
          isolation: "isolate",
        }}
      >
        <Video
          src={staticFile("shot4.mp4")}
          trimBefore={Math.round(trimStartSec * fps)}
          muted
          style={{
            position: "absolute",
            left: offX,
            top: offY,
            width: srcW * s,
            height: srcH * s,
          }}
        />
        <div style={screen}>
          <div style={inner}>
            <Img src={staticFile("mockup_typing.png")} style={img} />
            <Img
              src={staticFile("mockup_full.png")}
              style={{ ...img, opacity: answer }}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
