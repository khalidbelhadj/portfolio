import PrecedenceFigure from "./PrecedenceFigure.astro";
import StackDepthFigure from "./StackDepthFigure.astro";

// Every figure here can be used by name in any .mdx post, or as its `hero`.
export const figures: Record<string, typeof PrecedenceFigure> = {
  PrecedenceFigure,
  StackDepthFigure,
};
