import { useState } from "react";
import { Canvas, Key, Panel, Slider, Text } from "./kit";

const MIN = 2;
const MAX = 12;
const px = (n: number) => 44 + ((n - MIN) / (MAX - MIN)) * 540;
const py = (depth: number) => 220 - (depth / MAX) * 200;

// a + (b + (c + d)) has to push every number before it can add any of them.
const rightNested = (n: number) => n;
// ((a + b) + c) + d adds as it goes, so it never holds more than two.
const leftNested = () => 2;

export function StackDepth() {
  const [n, setN] = useState(8);
  return (
    <Panel
      title="Nesting to the right costs stack"
      aside={
        <div className="fig-keys">
          <Key tone="orange">1 + (2 + (3 + …))</Key>
          <Key tone="blue">((1 + 2) + 3) + …</Key>
        </div>
      }
    >
      <Canvas
        width={620}
        height={284}
        wide
        label={`Adding ${n} numbers needs a stack ${rightNested(n)} deep nested right, ${leftNested()} nested left`}
      >
        {[0, 4, 8, 12].map((d) => (
          <g key={d}>
            <line x1={44} x2={584} y1={py(d)} y2={py(d)} stroke={d ? "var(--rule)" : "var(--fig-line)"} />
            <Text x={34} y={py(d)} anchor="end" soft size={14}>{d}</Text>
          </g>
        ))}
        {[2, 4, 6, 8, 10, 12].map((v) => (
          <Text key={v} x={px(v)} y={240} anchor="middle" soft size={14}>{v}</Text>
        ))}
        <Text x={314} y={270} anchor="middle" size={14}>Numbers added</Text>
        <line x1={px(n)} x2={px(n)} y1={20} y2={220} stroke="var(--fig-line)" strokeDasharray="4 3" />
        <line x1={px(MIN)} y1={py(MIN)} x2={px(MAX)} y2={py(MAX)} stroke="var(--fig-orange)" strokeWidth={2.5} />
        <line x1={px(MIN)} y1={py(2)} x2={px(MAX)} y2={py(2)} stroke="var(--fig-blue)" strokeWidth={2.5} />
        {[
          { depth: rightNested(n), color: "var(--fig-orange)" },
          { depth: leftNested(), color: "var(--fig-blue)" },
        ].map((p) => (
          <g key={p.color}>
            <circle className="fig-shape" cx={px(n)} cy={py(p.depth)} r={5.5} style={{ fill: p.color }} />
            {(n > MIN || p.depth !== rightNested(n)) && (
              <Text x={px(n) + 10} y={py(p.depth) + 14}>{p.depth}</Text>
            )}
          </g>
        ))}
      </Canvas>
      <Slider label="Numbers" min={MIN} max={MAX} value={n} onChange={setN} readout={String(n)} />
    </Panel>
  );
}
