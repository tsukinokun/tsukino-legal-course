"use client";

import { useEffect, useState } from "react";

// 先生のドット絵。public/images/tsukino.png があればそれを、なければ仮の絵を使う。
const REAL = "/images/tsukino.png";
const PLACEHOLDER = "/images/tsukino-placeholder.svg";

let cached: string | null = null;
let pending: Promise<string> | null = null;

function resolveSrc(): Promise<string> {
  if (cached) return Promise.resolve(cached);
  if (!pending) {
    pending = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve((cached = REAL));
      img.onerror = () => resolve((cached = PLACEHOLDER));
      img.src = REAL;
    });
  }
  return pending;
}

function useTeacherSrc(): string | null {
  const [src, setSrc] = useState<string | null>(cached);
  useEffect(() => {
    let alive = true;
    resolveSrc().then((s) => alive && setSrc(s));
    return () => {
      alive = false;
    };
  }, []);
  return src;
}

/** 全身の立ち絵 */
export function TeacherFigure({ height = 260 }: { height?: number }) {
  const src = useTeacherSrc();
  return (
    <div className="teacher-figure" style={{ height }}>
      {src && <img src={src} alt="弁護士のつきの。先生" className="pixel" style={{ height }} />}
    </div>
  );
}

// 元画像（607×1409）で、頭全体（クマ耳〜襟元）が入る正方形の切り抜き範囲
const IMG_W = 607;
const IMG_H = 1409;
const CROP = { x: 35, y: 0, size: 540 };

/** 会話のアイコン（頭全体を切り抜く）。facing は吹き出しのある側。元の絵はやや左向きなので、右に吹き出しがあるときは左右反転して吹き出しの方を向かせる。 */
export function TeacherFace({ size = 64, facing = "right" }: { size?: number; facing?: "left" | "right" }) {
  const src = useTeacherSrc();
  const real = src === REAL;
  return (
    <div
      className="teacher-face pixel"
      role="img"
      aria-label="つきの。先生"
      style={{
        width: size,
        height: size,
        backgroundImage: src ? `url(${src})` : undefined,
        // 割合で指定して、CSS でアイコンの大きさが変わっても同じ範囲が映るようにする
        backgroundSize: real ? `${(IMG_W / CROP.size) * 100}% auto` : "220% auto",
        backgroundPosition: real
          ? `${(CROP.x / (IMG_W - CROP.size)) * 100}% ${(CROP.y / (IMG_H - CROP.size)) * 100}%`
          : "50% 4%",
        transform: real && facing === "right" ? "scaleX(-1)" : undefined,
      }}
    />
  );
}
