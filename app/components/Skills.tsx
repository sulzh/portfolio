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
  const container = useRef<HTMLDivElement>(null);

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
                : Math.min(92, n.label.length * 3.2 + 16),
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
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  className={
                    related.has(l.source) && related.has(l.target)
                      ? styles.activeLink
                      : styles.link
                  }
                />
              );
            })}
            {nodes.map((n) => (
              <g
                key={n.id}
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
                className={`${styles.node} ${n.kind === "root" ? styles.root : n.kind === "group" ? styles.group : styles.leaf} ${related.has(n.id) ? styles.related : ""}`}
              >
                <circle
                  r={n.kind === "root" ? 49 : n.kind === "group" ? 13 : 5}
                />
                <rect
                  x={-Math.max(30, n.label.length * 3.8)}
                  y={n.kind === "root" ? -28 : 10}
                  width={Math.max(60, n.label.length * 7.6)}
                  height={n.kind === "root" ? 56 : 26}
                  rx="3"
                />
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
                  <text textAnchor="middle" y="28">
                    {n.label}
                  </text>
                )}
              </g>
            ))}
          </svg>
        </div>
        <div className={styles.detail} aria-live="polite">
          <strong>{current.label}</strong>
          <span>{current.description}</span>
        </div>
        <p className={styles.hint}>
          Explore a node to see its connections. Node sizes indicate hierarchy,
          not proficiency.
        </p>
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
