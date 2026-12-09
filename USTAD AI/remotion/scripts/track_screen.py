"""Track the bright white phone screen in a clip, frame by frame.

Usage:
    python scripts/track_screen.py <video.mp4> [public/shot4_track.json]

Writes JSON: {width, height, fps, frames: [{x, y, w, h} | null, ...]}
Coordinates are in source-video pixels. Boxes are smoothed over time so the
overlay does not jitter.
"""
import json
import sys

import cv2
import numpy as np


def detect(frame):
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    gray = cv2.GaussianBlur(gray, (5, 5), 0)
    p = np.percentile(gray, 99.5)
    thr = max(170, p * 0.82)
    mask = (gray >= thr).astype(np.uint8)
    mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    n, labels, stats, _ = cv2.connectedComponentsWithStats(mask, 8)
    if n <= 1:
        return None
    best = None
    h_img, w_img = gray.shape
    for i in range(1, n):
        x, y, w, h, area = stats[i]
        if area < 0.01 * w_img * h_img:
            continue
        fill = area / float(w * h)
        aspect = h / float(w)
        # phone screen: tall-ish rectangle, mostly filled
        if fill < 0.6 or not (1.2 < aspect < 2.6):
            continue
        if best is None or area > best[4]:
            best = (x, y, w, h, area)
    if best is None:
        return None
    x, y, w, h, _ = best
    return [float(x), float(y), float(w), float(h)]


def smooth(boxes, radius=3):
    out = []
    for i in range(len(boxes)):
        window = [b for b in boxes[max(0, i - radius): i + radius + 1] if b]
        if not window:
            out.append(None)
            continue
        arr = np.median(np.array(window), axis=0)
        out.append({"x": round(arr[0], 2), "y": round(arr[1], 2),
                    "w": round(arr[2], 2), "h": round(arr[3], 2)})
    # fill gaps with nearest known box
    last = None
    for i, b in enumerate(out):
        if b:
            last = b
        elif last:
            out[i] = last
    nxt = None
    for i in range(len(out) - 1, -1, -1):
        if out[i]:
            nxt = out[i]
        elif nxt:
            out[i] = nxt
    return out


def main():
    src = sys.argv[1]
    dst = sys.argv[2] if len(sys.argv) > 2 else "public/shot4_track.json"
    cap = cv2.VideoCapture(src)
    fps = cap.get(cv2.CAP_PROP_FPS)
    w = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    h = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    boxes = []
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        boxes.append(detect(frame))
    cap.release()
    found = sum(1 for b in boxes if b)
    frames = smooth(boxes)
    with open(dst, "w", encoding="utf-8") as f:
        json.dump({"width": w, "height": h, "fps": fps, "frames": frames}, f)
    print(f"{src}: {len(boxes)} frames, screen found in {found}, {w}x{h} @ {fps:.2f} fps -> {dst}")


if __name__ == "__main__":
    main()
