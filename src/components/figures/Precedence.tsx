import { useState } from "react";
import { Arrow, Box, Canvas, Key, Node, Panel, Slider, Strip, Text } from "./kit";

type Tree = { at: number; text: string; left?: Tree; right?: Tree };
type Step = { at: number; name: string; stack: number[] };

const TOKENS = ["1", "+", "2", "×", "3"];
const XS = [110, 170, 230, 290, 350];

const num = (at: number): Tree => ({ at, text: TOKENS[at] ?? "" });
const op = (at: number, left: Tree, right: Tree): Tree => ({ ...num(at), left, right });

const VARIANTS = [
  { name: "× binds tighter", tree: op(1, num(0), op(3, num(2), num(4))) },
  { name: "Strictly left to right", tree: op(3, op(1, num(0), num(2)), num(4)) },
];

/** Evaluate the tree on a stack, recording the stack after every instruction. */
function run(tree: Tree): Step[] {
  const steps: Step[] = [];
  let stack: number[] = [];
  const visit = (t: Tree) => {
    if (t.left && t.right) {
      visit(t.left);
      visit(t.right);
      const [a = 0, b = 0] = stack.slice(-2);
      stack = [...stack.slice(0, -2), t.text === "+" ? a + b : a * b];
      steps.push({ at: t.at, name: t.text === "+" ? "add" : "mul", stack });
    } else {
      stack = [...stack, Number(t.text)];
      steps.push({ at: t.at, name: `push ${t.text}`, stack });
    }
  };
  visit(tree);
  return steps;
}

const RUNS = VARIANTS.map((v) => ({ ...v, steps: run(v.tree) }));
const LAST = TOKENS.length;

function nodes(t: Tree, depth = 0): { t: Tree; depth: number }[] {
  return [
    { t, depth },
    ...(t.left ? nodes(t.left, depth + 1) : []),
    ...(t.right ? nodes(t.right, depth + 1) : []),
  ];
}

const x = (t: Tree) => XS[t.at] ?? 0;
const y = (depth: number) => 212 + depth * 48;

function Parse({ variant, step }: { variant: (typeof RUNS)[number]; step: number }) {
  const all = nodes(variant.tree);
  const doneAt = (at: number) => variant.steps.findIndex((s) => s.at === at) + 1;
  const answer = variant.steps[LAST - 1]?.stack[0];
  const finished = step === LAST;
  return (
    <Canvas
      width={400}
      height={402}
      label={`${variant.name}: 1 + 2 × 3 evaluates to ${answer}`}
    >
      <Text x={230} y={12} anchor="middle" size={16}>{variant.name}</Text>
      <Text x={0} y={50}>Source</Text>
      <Box x={80} y={34} w={300} h={32}>1 + 2 * 3</Box>
      <Arrow x1={230} y1={72} x2={230} y2={94} />

      <Text x={0} y={126}>Tokens</Text>
      <Strip
        xs={XS}
        y={146}
        cells={TOKENS.map((label, i) => ({
          label,
          tall: i % 2 === 0,
          tone: i % 2 === 0 ? "stone" : "yellow",
        }))}
      />
      <Arrow x1={230} y1={160} x2={230} y2={182} />

      <Text x={0} y={260}>Tree</Text>
      {all.flatMap(({ t, depth }) =>
        [t.left, t.right].map(
          (c) =>
            c && (
              <line
                key={`${t.at}-${c.at}`}
                x1={x(t)}
                y1={y(depth)}
                x2={x(c)}
                y2={y(depth + 1)}
                stroke="var(--fig-line)"
                strokeWidth={1.25}
              />
            ),
        ),
      )}
      {all.map(({ t, depth }) => {
        const at = doneAt(t.at);
        const tone = at === step ? "orange" : t.left ? "yellow" : "stone";
        return (
          <Node
            key={t.at}
            x={x(t)}
            y={y(depth)}
            tone={at > step ? "none" : tone}
            dashed={at > step}
          >
            {t.text}
          </Node>
        );
      })}
      <Arrow x1={230} y1={332} x2={230} y2={356} dashed={!finished} />

      <Text x={0} y={380}>Result</Text>
      <Box
        x={150}
        y={362}
        w={160}
        h={36}
        round
        tone={finished ? "blue-tint" : "none"}
        dashed={!finished}
      >
        {finished ? answer : ""}
      </Box>
    </Canvas>
  );
}

function Stack({ variant, step }: { variant: (typeof RUNS)[number]; step: number }) {
  const deepest = Math.max(...variant.steps.map((s) => s.stack.length));
  return (
    <Canvas
      width={400}
      height={124}
      label={`${variant.name}: the stack is at most ${deepest} deep`}
    >
      <Text x={0} y={80}>Stack</Text>
      {variant.steps.map((s, i) => {
        const cx = XS[i] ?? 0;
        const reached = i + 1 <= step;
        return (
          <g key={i}>
            {s.stack.map((value, level) => (
              <Box
                key={level}
                x={cx - 25}
                y={68 - level * 28}
                w={50}
                h={28}
                tone={!reached ? "none" : i + 1 === step ? "orange" : "stone"}
                dashed={!reached}
              >
                {reached ? value : ""}
              </Box>
            ))}
            <Text x={cx} y={112} anchor="middle" soft size={14}>{s.name}</Text>
          </g>
        );
      })}
      <line x1={76} x2={384} y1={96} y2={96} stroke="var(--fig-line)" strokeWidth={1.25} />
    </Canvas>
  );
}

export function Precedence() {
  const [step, setStep] = useState(LAST);
  return (
    <>
      <Panel
        letter="a"
        title="Precedence changes the answer"
        aside={
          <div className="fig-keys">
            <Key tone="orange">current step</Key>
            <Key dashed>not run yet</Key>
          </div>
        }
      >
        <div className="fig-pair">
          {RUNS.map((v) => <Parse key={v.name} variant={v} step={step} />)}
        </div>
      </Panel>
      <Panel letter="b" title="It also changes how deep the stack gets">
        <div className="fig-pair">
          {RUNS.map((v) => <Stack key={v.name} variant={v} step={step} />)}
        </div>
      </Panel>
      <Slider
        label="Step"
        min={1}
        max={LAST}
        value={step}
        onChange={setStep}
        readout={`${step} of ${LAST}`}
      />
    </>
  );
}
