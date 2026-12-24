import { useId, type ReactNode } from "react";

// Shared pieces for figures. Colours live in globals.css as --fig-*.

export type Tone =
  | "stone"
  | "blue"
  | "yellow"
  | "orange"
  | "green"
  | "blue-tint"
  | "yellow-tint"
  | "orange-tint"
  | "green-tint"
  | "none";

const fill = (tone: Tone) => (tone === "none" ? "#fff" : `var(--fig-${tone})`);
// Solid blue is the only fill dark enough to need light text.
const textOn = (tone: Tone) => (tone === "blue" ? "#fff" : "var(--ink)");

export function Panel(props: {
  letter?: string;
  title: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="fig-panel">
      <div className="fig-title">
        <h3>
          {props.letter && <b>{props.letter}</b>}
          {props.title}
        </h3>
        {props.aside}
      </div>
      {props.children}
    </section>
  );
}

export function Canvas(props: {
  width: number;
  height: number;
  label: string;
  /** Wide drawings set larger text on phones, where they shrink the most. */
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <svg
      className={props.wide ? "fig-canvas fig-wide" : "fig-canvas"}
      viewBox={`0 0 ${props.width} ${props.height}`}
      role="img"
      aria-label={props.label}
    >
      {props.children}
    </svg>
  );
}

export function Text(props: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  soft?: boolean;
  size?: number;
}) {
  return (
    <text
      x={props.x}
      y={props.y}
      textAnchor={props.anchor ?? "start"}
      dominantBaseline="central"
      fontSize={props.size ?? 15}
      fill={props.soft ? "var(--soft)" : "var(--ink)"}
    >
      {props.children}
    </text>
  );
}

/** A labelled rectangle. `round` makes it a pill, `dashed` marks it unproven or not yet reached. */
export function Box(props: {
  x: number;
  y: number;
  w: number;
  h: number;
  tone?: Tone;
  dashed?: boolean;
  round?: boolean;
  children?: ReactNode;
}) {
  const { x, y, w, h, tone = "stone", dashed = false, round = false } = props;
  return (
    <g>
      <rect
        className="fig-shape"
        x={x}
        y={y}
        width={w}
        height={h}
        rx={round ? h / 2 : 2}
        style={{ fill: fill(tone) }}
        strokeDasharray={dashed ? "4 3" : undefined}
      />
      <text
        x={x + w / 2}
        y={y + h / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={15}
        fill={textOn(tone)}
      >
        {props.children}
      </text>
    </g>
  );
}

export function Node(props: {
  x: number;
  y: number;
  tone?: Tone;
  dashed?: boolean;
  children: ReactNode;
}) {
  const r = 17;
  return (
    <Box
      x={props.x - r}
      y={props.y - r}
      w={2 * r}
      h={2 * r}
      round
      tone={props.tone ?? "stone"}
      dashed={props.dashed ?? false}
    >
      {props.children}
    </Box>
  );
}

export function Arrow(props: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  dashed?: boolean;
  color?: string;
}) {
  const { x1, y1, x2, y2, color = "var(--fig-line)" } = props;
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const length = Math.hypot(x2 - x1, y2 - y1);
  return (
    <g transform={`translate(${x1} ${y1}) rotate(${angle})`}>
      <line
        x2={length - 8}
        stroke={color}
        strokeWidth={1.25}
        strokeDasharray={props.dashed ? "4 3" : undefined}
      />
      <path d={`M${length} 0l-9 -4.5v9z`} fill={color} />
    </g>
  );
}

/** A row of upright bars on a rail, one per item in a sequence. */
export function Strip(props: {
  xs: number[];
  y: number;
  cells: { label: string; tall: boolean; tone: Tone }[];
}) {
  const w = 50;
  const first = props.xs[0] ?? 0;
  const last = props.xs[props.xs.length - 1] ?? 0;
  return (
    <g>
      {props.cells.map((c, i) => {
        const h = c.tall ? 44 : 28;
        const x = (props.xs[i] ?? 0) - w / 2;
        const top = props.y - h;
        return (
          <g key={i}>
            <path
              className="fig-shape"
              d={`M${x} ${props.y}V${top + 5}q0 -5 5 -5h${w - 10}q5 0 5 5V${props.y}z`}
              style={{ fill: fill(c.tone) }}
            />
            <text
              x={x + w / 2}
              y={top + h / 2}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={15}
              fill={textOn(c.tone)}
            >
              {c.label}
            </text>
          </g>
        );
      })}
      <rect
        className="fig-shape"
        x={first - w / 2 - 5}
        y={props.y}
        width={last - first + w + 10}
        height={7}
        rx={3.5}
        style={{ fill: fill("stone") }}
      />
    </g>
  );
}

export function Key(props: { tone?: Tone; dashed?: boolean; children: ReactNode }) {
  return (
    <span className="fig-key">
      <i
        style={{
          background: fill(props.tone ?? "none"),
          borderStyle: props.dashed ? "dashed" : "solid",
        }}
      />
      {props.children}
    </span>
  );
}

export function Slider(props: {
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
  readout: string;
}) {
  const id = useId();
  return (
    <div className="fig-slider">
      <label htmlFor={id}>{props.label}</label>
      <input
        id={id}
        type="range"
        min={props.min}
        max={props.max}
        value={props.value}
        aria-valuetext={props.readout}
        onChange={(e) => props.onChange(Number(e.target.value))}
      />
      <output htmlFor={id}>{props.readout}</output>
    </div>
  );
}
