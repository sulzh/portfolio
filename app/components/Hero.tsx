"use client";
import { useEffect, useState, type CSSProperties } from "react";
import { heroTitles, profile } from "@/lib/content";
import styles from "../portfolio.module.css";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"still" | "out" | "in">("still");
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(q.matches);
    update();
    q.addEventListener("change", update);
    return () => q.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const duration =
      phase === "still"
        ? 2500
        : 650 + heroTitles.steps[index].prefix.length * 25;
    const timer = setTimeout(() => {
      if (phase === "still") setPhase("out");
      else if (phase === "out") {
        setIndex((i) => (i + 1) % heroTitles.steps.length);
        setPhase("in");
      } else setPhase("still");
    }, duration);
    return () => clearTimeout(timer);
  }, [index, phase, paused, reduced]);

  const title = heroTitles.steps[reduced ? heroTitles.steps.length - 1 : index];

  return (
    <section className={styles.hero} id="top" aria-label="Introduction">
      {/* <div className={styles.heroMeta}>
        <span>Independent thinking. Product ownership.</span>
        <span>
          {profile.location} <span className={styles.dot} />
        </span>
      </div> */}
      <h1 className={styles.heroTitle}>
        <span className="sr-only">
          {profile.name} — {profile.titles.join(" | ")}
        </span>
        <span
          aria-hidden="true"
          className={styles.titleStage}
          data-phase={reduced ? "still" : phase}
          data-paused={paused}
        >
          {heroTitles.steps.map(({ prefix }) => (
            <span key={prefix} className={styles.titleMeasure}>
              {prefix}
            </span>
          ))}
          <span
            className={styles.titleVisible}
            key={title.prefix}
            style={{ color: title.color }}
          >
            {[...title.prefix].map((letter, i) => (
              <span
                className={styles.letter}
                style={{ "--delay": `${i * 25}ms` } as CSSProperties}
                key={i}
              >
                {letter === " " ? "\u00a0" : letter}
              </span>
            ))}
          </span>
        </span>
        <span className={styles.titleSuffix} aria-hidden="true">
          {heroTitles.suffix}
        </span>
      </h1>
      <div className={styles.heroBottom}>
        <div className={styles.heroIndex}>
          {/* <span>REACT & TYPESCRIPT</span>
          <span>FINTECH / SAAS / PRODUCT</span> */}
          <button
            className={styles.pause}
            onClick={() => setPaused((p) => !p)}
            disabled={reduced}
            aria-pressed={paused}
            aria-label={
              reduced
                ? "Motion reduced"
                : paused
                  ? "Resume title animation"
                  : "Pause title animation"
            }
          >
            {reduced
              ? "Motion reduced"
              : paused
                ? "▶ Resume animation"
                : "Ⅱ Pause animation"}
          </button>
        </div>
        <div className={styles.heroDescription}>
          <p>
            I build production web applications and own product challenges
            end-to-end — from frontend architecture and UX decisions to API
            integrations and delivery.
          </p>
          <div className={styles.actions}>
            <a className={styles.primaryLink} href="#projects">
              View my work <span>↘</span>
            </a>
            <a className={styles.textLink} href="#contact">
              Get in touch ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
