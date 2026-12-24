import { Arrow, Box, Canvas, Node, Strip, Text, type Tone } from "./kit";

const TONES: Tone[] = ["stone", "blue", "yellow", "orange", "green"];
const TINTS: Tone[] = ["blue-tint", "yellow-tint", "orange-tint", "green-tint"];

export function Shapes() {
  return (
    <Canvas width={620} height={222} label="Every diagram shape, labelled with its name">
      <Text x={0} y={24}>Box</Text>
      <Box x={100} y={8} w={150} h={32}>solid</Box>
      <Box x={270} y={8} w={150} h={32} tone="none" dashed>dashed</Box>
      <Box x={440} y={8} w={150} h={32} round tone="blue-tint">round</Box>

      <Text x={0} y={92}>Node</Text>
      <Node x={118} y={92}>1</Node>
      <Node x={175} y={92} tone="yellow">+</Node>
      <Node x={232} y={92} tone="none" dashed>?</Node>

      <Text x={320} y={92}>Arrow</Text>
      <Arrow x1={440} y1={84} x2={590} y2={84} />
      <Arrow x1={440} y1={102} x2={590} y2={102} dashed color="var(--fig-orange)" />

      <Text x={0} y={192}>Strip</Text>
      <Strip
        xs={[126, 184, 242, 300, 358, 416, 474, 532]}
        y={210}
        cells={[
          { label: "let", tall: true, tone: "blue" },
          { label: "x", tall: true, tone: "stone" },
          { label: "=", tall: false, tone: "yellow" },
          { label: "4", tall: true, tone: "stone" },
          { label: "+", tall: false, tone: "yellow" },
          { label: "y", tall: true, tone: "orange" },
          { label: "*", tall: false, tone: "yellow" },
          { label: "2", tall: true, tone: "stone" },
        ]}
      />
    </Canvas>
  );
}

export function Colours() {
  return (
    <Canvas width={620} height={84} label="Figure colours and their tints">
      {TONES.map((t, i) => (
        <Box key={t} x={1 + i * 124} y={2} w={116} h={36} tone={t}>{t}</Box>
      ))}
      {TINTS.map((t, i) => (
        <Box key={t} x={125 + i * 124} y={46} w={116} h={36} tone={t}>{t}</Box>
      ))}
    </Canvas>
  );
}
