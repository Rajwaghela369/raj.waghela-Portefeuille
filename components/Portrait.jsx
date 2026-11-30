"use client";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageContext";

const copy = {
  en: {
    portrait: "Interactive portrait of Raj Waghela",
    signal: "Portrait signal",
    pause: "Pause portrait animation",
    play: "Play portrait animation",
    pauseTitle: "Pause motion",
    playTitle: "Play motion",
    alt: "Portrait of Raj Waghela wearing glasses",
    mode: "RENDER MODE",
    signalMode: "Signal",
    photo: "Photo",
  },
  de: {
    portrait: "Interaktives Porträt von Raj Waghela",
    signal: "Porträtsignal",
    pause: "Porträtanimation pausieren",
    play: "Porträtanimation abspielen",
    pauseTitle: "Bewegung pausieren",
    playTitle: "Bewegung abspielen",
    alt: "Porträt von Raj Waghela mit Brille",
    mode: "DARSTELLUNG",
    signalMode: "Signal",
    photo: "Foto",
  },
};

function getMotionDefault() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
export default function Portrait() {
  const { language } = useLanguage();
  const t = copy[language];
  const canvasRef = useRef(null);
  const [mode, setMode] = useState("signal");
  const [motion, setMotion] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      setMode(
        localStorage.getItem("rw-portrait") === "photo" ? "photo" : "signal",
      );
      const saved = localStorage.getItem("rw-motion");
      setMotion(getMotionDefault() && saved !== "off");
    } catch {
      setMotion(getMotionDefault());
    }
  }, []);
  function changeMode(next) {
    setMode(next);
    try {
      localStorage.setItem("rw-portrait", next);
    } catch {}
  }
  function toggle() {
    setMotion(!motion);
    try {
      localStorage.setItem("rw-motion", motion ? "off" : "on");
    } catch {}
  }
  useEffect(() => {
    if (mode !== "signal") return;
    const c = canvasRef.current,
      ctx = c.getContext("2d");
    if (!ctx) return;
    let stopped = false,
      frame = 0,
      previous = -100,
      visible = true,
      start = performance.now(),
      px = 0,
      py = 0;
    const size = 640,
      step = 3.4,
      src = new Image();
    c.width = size;
    c.height = size;
    const move = (e) => {
      const b = c.getBoundingClientRect();
      px = (e.clientX - b.left) / b.width - 0.5;
      py = (e.clientY - b.top) / b.height - 0.5;
    };
    const leave = () => {
      px = 0;
      py = 0;
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(c);
    c.addEventListener("pointermove", move);
    c.addEventListener("pointerleave", leave);
    src.onload = () => {
      if (stopped) return;
      const buffer = document.createElement("canvas");
      buffer.width = size;
      buffer.height = size;
      const b = buffer.getContext("2d", { willReadFrequently: true });
      b.drawImage(src, 47, 24, 675, 675, 0, 0, size, size);
      const bytes = b.getImageData(0, 0, size, size).data;
      const bins = Array.from({ length: 24 }, () => []);
      for (let y = 2; y < size; y += step)
        for (let x = 2; x < size; x += step) {
          const i = (Math.floor(y) * size + Math.floor(x)) * 4;
          const lum =
            (0.25 * bytes[i] + 0.6 * bytes[i + 1] + 0.15 * bytes[i + 2]) / 255;
          const radius = Math.hypot((x - 320) / 324, (y - 330) / 331);
          if (radius > 1) continue;
          const edge = Math.max(0, Math.min(1, (1 - radius) * 15));
          const val = Math.min(1, Math.max(0, (lum - 0.035) * 1.38)) * edge;
          if (val < 0.045) continue;
          bins[Math.min(23, Math.floor(val * 24))].push([x, y]);
        }
      function render(now) {
        if (stopped) return;
        if ((visible && now - previous > 45) || !motion) {
          previous = now;
          const t = motion ? (now - start) / 1000 : 0;
          ctx.clearRect(0, 0, size, size);
          const sweep = ((t * 0.24) % 1.8) - 0.25;
          for (let k = 0; k < bins.length; k++) {
            const v = (k + 0.5) / 24;
            ctx.fillStyle =
              "rgb(" +
              Math.round(75 + 180 * v) +
              "," +
              Math.round(63 + 173 * v) +
              "," +
              Math.round(48 + 151 * v) +
              ")";
            ctx.beginPath();
            const w = 0.8 + 1.95 * Math.sqrt(v);
            for (const [x, y] of bins[k]) {
              const band = motion
                ? Math.max(0, 1 - Math.abs(y / size - sweep) * 8)
                : 0;
              const settle = motion ? Math.max(0, 1 - t / 1.5) ** 3 : 0;
              const dx =
                settle * (53 * Math.sin(y * 0.06) + 19 * Math.cos(x * 0.09)) +
                band * 7 * Math.sin(y * 0.14 + t * 2) +
                (motion ? px * (v - 0.3) * 15 : 0);
              const dy = motion ? py * (v - 0.3) * 7 : 0;
              ctx.rect(x + dx, y + dy, w + band * 0.45, w);
            }
            ctx.fill();
          }
        }
        if (motion) frame = requestAnimationFrame(render);
      }
      render(performance.now());
      setReady(true);
    };
    src.src = "/raj.png";
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      io.disconnect();
      c.removeEventListener("pointermove", move);
      c.removeEventListener("pointerleave", leave);
    };
  }, [mode, motion]);
  return (
    <figure
      className={
        "portrait " +
        (mode === "signal" && ready ? "signal-mode" : "photo-mode")
      }
      aria-label={t.portrait}
    >
      <div className="scope">
        <span className="overline">
          <i className="pips" aria-hidden="true" />
          {t.signal}
        </span>
        <button
          className="iconbtn"
          onClick={toggle}
          disabled={mode === "photo"}
          aria-label={
            motion ? t.pause : t.play
          }
          title={motion ? t.pauseTitle : t.playTitle}
        >
          {motion ? "Ⅱ" : "▷"}
        </button>
      </div>
      <div className="portraitframe">
        <div className="circle-ruler" aria-hidden="true" />
        <img
          className="photo"
          src="/raj.png"
          alt={t.alt}
        />
        <canvas id="signal" ref={canvasRef} aria-hidden="true" />
        <div className="reticle tl" />
        <div className="reticle br" />
      </div>
      <figcaption>
        <span>{t.mode}</span>
        <div className="switch">
          {["signal", "photo"].map((m) => (
            <button
              key={m}
              onClick={() => changeMode(m)}
              aria-pressed={mode === m}
            >
              {m === "signal" ? t.signalMode : t.photo}
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
