"use client";

import { useEffect, useRef, useState } from "react";
import {
  forceSimulation,
  forceX,
  forceY,
  forceCollide,
  type SimulationNodeDatum,
} from "d3-force";
import pageStyles from "./ProjectPage.module.css";
import styles from "./RailEcosystem.module.css";

type Point = SimulationNodeDatum & {
  id: string;
  label: string;
  kind: "infrastructure" | "platform" | "product" | "workflow";
  x: number;
  y: number;
};
const infrastructure = [
  "Banking rails",
  "Stablecoins",
  "Payments",
  "Transactions",
  "Accounts",
  "Compliance",
  "APIs",
];
const applications = [
  {
    id: "management",
    label: "Management UI",
    workflows: [
      "Customers",
      "Payments",
      "Accounts",
      "Settlements",
      "Documents",
    ],
  },
  {
    id: "onboarding",
    label: "Onboarding UI",
    workflows: [
      "New customers",
      "Self-service onboarding",
      "Compliance",
      "Documents",
    ],
  },
  {
    id: "admin",
    label: "Internal Admin UI",
    workflows: ["Support", "Compliance", "Operations", "Internal workflows"],
  },
];
const links = [
  ...infrastructure.map((_, i) => ({
    source: `infra-${i}`,
    target: "platform",
  })),
  ...applications.flatMap((app) => [
    { source: "platform", target: app.id },
    ...app.workflows.map((label) => ({ source: app.id, target: label })),
  ]),
];

function layout(mobile: boolean): Point[] {
  const points: Point[] = [];
  const add = (
    id: string,
    label: string,
    kind: Point["kind"],
    x: number,
    y: number,
  ) => points.push({ id, label, kind, x, y });
  infrastructure.forEach((label, i) =>
    add(
      `infra-${i}`,
      label,
      "infrastructure",
      mobile ? 64 + (i % 2) * 192 : 85 + (i % 2) * 35,
      mobile ? 70 + Math.floor(i / 2) * 46 : 100 + i * 64,
    ),
  );
  add(
    "platform",
    "RAIL PLATFORM",
    "platform",
    mobile ? 160 : 340,
    mobile ? 292 : 300,
  );
  applications.forEach((app, i) =>
    add(
      app.id,
      app.label,
      "product",
      mobile ? 160 : 575,
      mobile ? [380, 720, 1040][i] : 135 + i * 175,
    ),
  );
  const positions: [string, number, number][] = mobile
    ? [
        ["Customers", 70, 470],
        ["Payments", 250, 470],
        ["Accounts", 70, 530],
        ["Settlements", 250, 530],
        ["Documents", 160, 610],
        ["New customers", 70, 820],
        ["Self-service onboarding", 240, 820],
        ["Compliance", 160, 930],
        ["Support", 70, 1140],
        ["Operations", 250, 1140],
        ["Internal workflows", 160, 1220],
      ]
    : [
        ["Customers", 875, 78],
        ["Payments", 1010, 120],
        ["Accounts", 860, 150],
        ["Settlements", 1010, 196],
        ["Documents", 806, 228],
        ["New customers", 1010, 283],
        ["Self-service onboarding", 918, 343],
        ["Compliance", 805, 405],
        ["Support", 1010, 452],
        ["Operations", 870, 491],
        ["Internal workflows", 1000, 550],
      ];
  positions.forEach(([label, x, y]) => add(label, label, "workflow", x, y));
  const targets = new Map(
    points.map((point) => [point.id, { x: point.x, y: point.y }]),
  );
  // Strong positional constraints preserve the editorial reading order. Settle
  // synchronously, like Skills, without its continuous ambient animation.
  const simulation = forceSimulation(points)
    .force(
      "x",
      forceX<Point>((point) => targets.get(point.id)!.x).strength(0.9),
    )
    .force(
      "y",
      forceY<Point>((point) => targets.get(point.id)!.y).strength(0.9),
    )
    .force(
      "collision",
      forceCollide<Point>((point) => (point.kind === "product" ? 38 : 22)),
    )
    .stop();
  simulation.tick(120);
  simulation.stop();
  return points;
}
const desktop = layout(false);
const mobileLayout = layout(true);

export default function RailEcosystem() {
  const container = useRef<HTMLDivElement>(null);
  const [mobile, setMobile] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) =>
      setMobile(entry.contentRect.width < 760),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const selected = hovered ?? focused ?? pinned;
  const nodes = mobile ? mobileLayout : desktop;
  const byId = new Map(nodes.map((point) => [point.id, point]));
  const related = new Set([
    selected,
    ...links
      .filter((link) => link.source === selected || link.target === selected)
      .flatMap((link) => [link.source, link.target]),
  ]);
  return (
    <section
      className={`${pageStyles.section} ${styles.section}`}
      aria-labelledby="rail-ecosystem-title"
    >
      <header className={pageStyles.sectionHeader}>
        <p className={pageStyles.label}>Rail / Product ecosystem</p>
        <h2 id="rail-ecosystem-title">
          From infrastructure
          <br />
          to usable products.
        </h2>
        <p className={styles.intro}>
          Three applications connected Rail’s underlying financial
          infrastructure with customers and internal teams.
        </p>
      </header>
      <div ref={container} className={styles.graph} data-mobile={mobile}>
        <svg
          viewBox={mobile ? "0 0 320 1300" : "0 0 1100 600"}
          role="group"
          aria-label="Rail product ecosystem"
          aria-describedby="rail-ecosystem-description"
          onPointerLeave={() => setHovered(null)}
        >
          <text className={styles.column} x={mobile ? 0 : 40} y="24">
            01 / INFRASTRUCTURE
          </text>
          <text
            className={styles.column}
            x={mobile ? 0 : 510}
            y={mobile ? 345 : 24}
          >
            {mobile ? "02 / APPLICATIONS & WORKFLOWS" : "02 / APPLICATIONS"}
          </text>
          {!mobile && (
            <text className={styles.column} x={835} y={24}>
              03 / USERS &amp; WORKFLOWS
            </text>
          )}
          <g aria-hidden="true">
            {links.map((link) => {
              const a = byId.get(link.source)!;
              const b = byId.get(link.target)!;
              const active =
                link.source === selected || link.target === selected;
              return (
                <path
                  key={`${link.source}-${link.target}`}
                  d={
                    mobile &&
                    link.source === "platform" &&
                    link.target !== "management"
                      ? `M ${a.x} ${a.y} C 12 ${a.y + 50}, 12 ${a.y + 50}, 12 ${a.y + 120} L 12 ${b.y - 65} Q 12 ${b.y}, ${b.x} ${b.y}`
                      : `M ${a.x} ${a.y} L ${b.x} ${b.y}`
                  }
                  className={`${styles.link} ${active ? styles.activeLink : ""}`}
                  data-active={active}
                  opacity={selected && !active ? 0.38 : 1}
                />
              );
            })}
          </g>
          {nodes.map((node) => {
            const product = node.kind === "product";
            const app = applications.find((app) => app.id === node.id);
            const split =
              mobile &&
              (product ||
                node.label === "Self-service onboarding" ||
                node.label === "Internal workflows");
            const words = split ? node.label.split(" ") : [];
            const last = words.pop();
            return (
              <g
                key={node.id}
                transform={`translate(${node.x},${node.y})`}
                className={`${styles.node} ${styles[node.kind]} ${related.has(node.id) ? styles.related : ""}`}
                data-node={node.id}
                data-muted={!!selected && !related.has(node.id)}
                role={product ? "button" : undefined}
                tabIndex={product ? 0 : undefined}
                aria-label={
                  app
                    ? `${app.label}: Rail Platform, ${app.workflows.join(", ")}. Activate to keep connections highlighted.`
                    : undefined
                }
                aria-pressed={product ? selected === node.id : undefined}
                onPointerEnter={product ? () => setHovered(node.id) : undefined}
                onPointerLeave={product ? () => setHovered(null) : undefined}
                onFocus={product ? () => setFocused(node.id) : undefined}
                onBlur={product ? () => setFocused(null) : undefined}
                onClick={
                  product
                    ? () => setPinned(pinned === node.id ? null : node.id)
                    : undefined
                }
                onKeyDown={
                  product
                    ? (event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setPinned(pinned === node.id ? null : node.id);
                        }
                        if (event.key === "Escape") {
                          setPinned(null);
                          setFocused(null);
                          setHovered(null);
                        }
                      }
                    : undefined
                }
              >
                {product && (
                  <rect
                    className={styles.hitArea}
                    x={mobile ? -77 : -110}
                    y="-22"
                    width={mobile ? 154 : 220}
                    height={mobile ? 88 : 66}
                  />
                )}
                <circle
                  className={styles.dot}
                  r={product ? 10 : node.kind === "platform" ? 10 : 4}
                />
                <text textAnchor="middle" y={product ? 34 : 23}>
                  {split ? (
                    <>
                      <tspan x="0">{words.join(" ")}</tspan>
                      <tspan x="0" dy={product ? 22 : 18}>
                        {last}
                      </tspan>
                    </>
                  ) : (
                    node.label
                  )}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <p className={styles.hint}>
        Hover, focus, or tap an application to trace its connections.
      </p>
      <div id="rail-ecosystem-description" className="sr-only">
        <p>
          Financial infrastructure — {infrastructure.join(", ")} — connects
          through Rail Platform to three applications.
        </p>
        <ul>
          {applications.map((app) => (
            <li key={app.id}>
              {app.label}: {app.workflows.join(", ")}.
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
