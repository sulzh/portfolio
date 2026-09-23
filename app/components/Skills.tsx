"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  forceSimulation,
  forceLink,
  forceManyBody,
  forceCollide,
  forceX,
  forceY,
  type SimulationNodeDatum,
  type SimulationLinkDatum,
} from "d3-force";
import {
  skillNodes,
  skillLinks,
  skillGroups,
  type SkillNode,
} from "@/lib/content";
import styles from "./Skills.module.css";

type Node = SkillNode & SimulationNodeDatum & { x: number; y: number };
type Link = SimulationLinkDatum<Node>;
const radius = (n: SkillNode) =>
  n.kind === "root" ? 48 : n.kind === "group" ? 13 : 5;
const endpoints = (a: Node, b: Node) => {
  const distance = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const dx = (b.x - a.x) / distance,
    dy = (b.y - a.y) / distance;
  return {
    x1: a.x + dx * radius(a),
    y1: a.y + dy * radius(a),
    x2: b.x - dx * radius(b),
    y2: b.y - dy * radius(b),
  };
};

const width = 1200,
  height = 720;

const subscribe = (callback: () => void) => {
  const query = window.matchMedia("(max-width: 767px)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};

const snapshot = () => window.matchMedia("(max-width: 767px)").matches;

export default function Skills() {
  const [view, setView] = useState<"graph" | "list" | null>(null);
  const [nodes, setNodes] = useState<Node[]>([]);
  const [selected, setSelected] = useState("root");

  const selection = useRef(selected);
  const svg = useRef<SVGSVGElement>(null);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    selection.current = selected;
  }, [selected]);

  useEffect(() => {
    if (!container.current) return;
    const element = container.current;
    const layout = () => {
      const mobile = element.clientWidth < 650;
      const q = window.matchMedia("(prefers-reduced-motion: reduce)");
      const points: Node[] = skillNodes.map((n, i) => {
        const group = skillGroups.findIndex((g) => g.name === n.group);
        const angle = (group * Math.PI) / 3 - Math.PI / 2;
        const cx = 600 + Math.cos(angle) * 360,
          cy = 360 + Math.sin(angle) * 210;
        return {
          ...n,
          x: n.kind === "root" ? 600 : cx + Math.sin(i * 2.4) * 100,
          y: n.kind === "root" ? 360 : cy + Math.cos(i * 2.4) * 70,
          ...(n.kind === "root" ? { fx: 600, fy: 360 } : {}),
        };
      });
      const target = (n: Node, axis: "x" | "y") => {
        if (n.kind === "root") return axis === "x" ? 600 : 360;
        const angle =
          (skillGroups.findIndex((g) => g.name === n.group) * Math.PI) / 3 -
          Math.PI / 2;
        return axis === "x"
          ? 600 + Math.cos(angle) * 360
          : 360 + Math.sin(angle) * 210;
      };
      const sim = forceSimulation(points)
        .force(
          "link",
          forceLink<Node, Link>(skillLinks.map((l) => ({ ...l })))
            .id((n) => n.id)
            .distance((l) => ((l.source as Node).kind === "root" ? 240 : 90))
            .strength(0.15),
        )
        .force("charge", forceManyBody().strength(-85))
        .force(
          "collision",
          forceCollide<Node>((n) =>
            n.kind === "root"
              ? 78
              : n.kind === "group"
                ? 66
                : Math.max(42, n.label.length * 3.5 + 16),
          ).iterations(3),
        )
        .force("x", forceX<Node>((n) => target(n, "x")).strength(0.1))
        .force("y", forceY<Node>((n) => target(n, "y")).strength(0.16))
        .stop();
      for (let i = 0; i < 300; i++) sim.tick();
      points.forEach((n) => {
        const margin = Math.max(70, n.label.length * 3.6 + 12);
        n.x = Math.max(margin, Math.min(width - margin, n.x));
        n.y = Math.max(38, Math.min(height - 38, n.y));
      });
      // Resolve label boxes after viewport clamping, which can bring nodes together.
      const bounds = (n: Node) => ({
        half: n.kind === "root" ? 76 : Math.max(26, n.label.length * 3.6 + 10),
        top: n.kind === "root" ? 76 : 24,
        bottom: n.kind === "root" ? 76 : n.kind === "group" ? 48 : 40,
      });
      for (let pass = 0; pass < 90; pass++) {
        for (let i = 0; i < points.length; i++) {
          const a = points[i],
            aa = bounds(a);
          for (let j = i + 1; j < points.length; j++) {
            const b = points[j],
              bb = bounds(b);
            const overlapX = aa.half + bb.half - Math.abs(a.x - b.x);
            const overlapY =
              Math.min(a.y + aa.bottom, b.y + bb.bottom) -
              Math.max(a.y - aa.top, b.y - bb.top);
            if (overlapX <= 0 || overlapY <= 0) continue;
            const axis = overlapX < overlapY ? "x" : "y";
            const shift =
              ((axis === "x" ? overlapX : overlapY) + 1) *
              (a[axis] < b[axis] ? -1 : 1);
            if (a.kind === "root") b[axis] -= shift;
            else if (b.kind === "root") a[axis] += shift;
            else {
              a[axis] += shift / 2;
              b[axis] -= shift / 2;
            }
          }
          if (a.kind !== "root") {
            a.x = Math.max(aa.half + 6, Math.min(width - aa.half - 6, a.x));
            a.y = Math.max(aa.top + 6, Math.min(height - aa.bottom - 6, a.y));
          }
        }
      }
      points.forEach((n) => {
        const box = bounds(n);
        n.x = Math.max(box.half + 6, Math.min(width - box.half - 6, n.x));
        n.y = Math.max(box.top + 6, Math.min(height - box.bottom - 6, n.y));
      });
      element.dataset.motion = q.matches ? "reduced" : "standard";
      element.dataset.mobile = String(mobile);
      setNodes(points.map((n) => ({ ...n })));
      sim.stop();
    };
    layout();
    const observer = new ResizeObserver(layout);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const mobile = useSyncExternalStore(subscribe, snapshot, () => false);
  const activeView = view ?? (mobile ? "list" : "graph");

  useEffect(() => {
    const element = container.current;
    const drawing = svg.current;
    if (!element || !drawing || !nodes.length) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const groups = Array.from(
      drawing.querySelectorAll<SVGGElement>("[data-node]"),
    );
    const lines = Array.from(
      drawing.querySelectorAll<SVGLineElement>("[data-link]"),
    );
    const particles = Array.from(
      drawing.querySelectorAll<SVGCircleElement>("[data-particle]"),
    );
    let visible = false,
      frame = 0,
      elapsed = 0,
      previous = 0;
    const render = (time: number) => {
      const positions = new Map(
        nodes.map((n, i) => {
          const phase = i * 2.399;
          const moving = n.kind !== "root" && !motion.matches;
          const x = n.x + (moving ? Math.sin(time / 3500 + phase) * 3 : 0);
          const y = n.y + (moving ? Math.cos(time / 4200 + phase) * 2.5 : 0);
          groups[i]?.setAttribute("transform", `translate(${x},${y})`);
          return [n.id, { ...n, x, y }];
        }),
      );
      skillLinks.forEach((link, i) => {
        const a = positions.get(link.source)!,
          b = positions.get(link.target)!;
        const edge = endpoints(a, b);
        Object.entries(edge).forEach(([key, value]) =>
          lines[i]?.setAttribute(key, String(value)),
        );
        const particle = particles[i];
        const active =
          link.source === selection.current ||
          link.target === selection.current;
        // A staggered duty cycle keeps only a handful of signals visible at once.
        const progress = (time / (active ? 3800 : 6200) + i * 0.618) % 4;
        particle?.setAttribute(
          "cx",
          String(edge.x1 + (edge.x2 - edge.x1) * Math.min(progress, 1)),
        );
        particle?.setAttribute(
          "cy",
          String(edge.y1 + (edge.y2 - edge.y1) * Math.min(progress, 1)),
        );
        particle?.setAttribute(
          "opacity",
          String(
            progress < 1 && !motion.matches
              ? Math.sin(progress * Math.PI) * (active ? 0.95 : 0.3)
              : 0,
          ),
        );
      });
    };
    const tick = (now: number) => {
      if (previous) elapsed += Math.min(now - previous, 50);
      previous = now;
      render(elapsed);
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      const running =
        visible &&
        !document.hidden &&
        activeView === "graph" &&
        !motion.matches;
      element.dataset.running = String(running);
      element.dataset.motion = motion.matches ? "reduced" : "standard";
      if (motion.matches) render(0);
      if (running) frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && activeView === "graph") element.dataset.entered = "true";
        sync();
      },
      { threshold: 0.05 },
    );
    observer.observe(drawing);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    render(0);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, [nodes, activeView]);

  const current = skillNodes.find((n) => n.id === selected)!;
  const related = new Set([
    selected,
    ...skillLinks
      .filter((l) => l.source === selected || l.target === selected)
      .flatMap((l) => [l.source, l.target]),
  ]);
  const byId = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div ref={container} className={styles.skills} data-view={activeView}>
      <div className={styles.toolbar}>
        <p>A working set, connected by product thinking.</p>
        <div className={styles.toggle} role="group" aria-label="Skills display">
          <button
            className={styles.graphButton}
            aria-pressed={activeView === "graph"}
            onClick={() => setView("graph")}
          >
            Graph
          </button>
          <button
            className={styles.listButton}
            aria-pressed={activeView === "list"}
            onClick={() => setView("list")}
          >
            List
          </button>
        </div>
      </div>
      <div className={styles.graph}>
        <div className={styles.canvas}>
          <svg
            ref={svg}
            viewBox={`0 0 ${width} ${height}`}
            aria-label="Connected engineering skills"
            role="group"
          >
            {skillLinks.map((l) => {
              const a = byId.get(l.source),
                b = byId.get(l.target);
              if (!a || !b) return null;
              return (
                <line
                  key={`${l.source}-${l.target}`}
                  data-link=""
                  aria-hidden="true"
                  {...endpoints(a, b)}
                  className={
                    l.source === selected || l.target === selected
                      ? styles.activeLink
                      : styles.link
                  }
                />
              );
            })}
            <g className={styles.particles} aria-hidden="true">
              {skillLinks.map((l) => (
                <circle
                  key={`${l.source}-${l.target}`}
                  data-particle=""
                  r={l.source === selected || l.target === selected ? 2.6 : 1.8}
                  opacity="0"
                />
              ))}
            </g>
            {nodes.map((n) => (
              <g
                key={n.id}
                data-node={n.id}
                transform={`translate(${n.x},${n.y})`}
                role="button"
                tabIndex={0}
                aria-label={`${n.label}: ${n.description}`}
                aria-pressed={selected === n.id}
                onFocus={() => setSelected(n.id)}
                onMouseEnter={() => setSelected(n.id)}
                onClick={() => setSelected(n.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(n.id);
                  }
                }}
                className={`${styles.node} ${n.kind === "root" ? styles.root : n.kind === "group" ? styles.group : ""} ${related.has(n.id) ? styles.related : ""}`}
              >
                <circle
                  className={styles.hitArea}
                  r={Math.max(22, radius(n))}
                  aria-hidden="true"
                />
                {n.kind === "root" && (
                  <circle className={styles.halo} r="65" aria-hidden="true" />
                )}
                <circle className={styles.dot} r={radius(n)} />
                {n.kind === "root" ? (
                  <text textAnchor="middle">
                    <tspan x="0" dy="-4">
                      Product
                    </tspan>
                    <tspan x="0" dy="20">
                      Engineering
                    </tspan>
                  </text>
                ) : (
                  <text textAnchor="middle" y={n.kind === "group" ? 36 : 28}>
                    {n.label}
                  </text>
                )}
              </g>
            ))}
          </svg>
        </div>
      </div>
      <div className={styles.list}>
        {skillGroups.map((g) => (
          <article key={g.name}>
            <h3>
              {g.name}
              {g.name === "Currently expanding" && (
                <span>Learning & development</span>
              )}
            </h3>
            <p>{g.description}</p>
            <ul>
              {g.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <noscript>
        <p>The complete skills list is available below.</p>
        <ul>
          {skillGroups.map((g) => (
            <li key={g.name}>
              {g.name}: {g.skills.join(", ")}
            </li>
          ))}
        </ul>
      </noscript>
    </div>
  );
}
