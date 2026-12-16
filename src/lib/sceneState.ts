/**
 * Shared, mutable state that DOM components write and the WebGL scene reads
 * every frame. Kept outside React so scrolling never triggers re-renders.
 */
export type SceneState = {
  /** Continuous section index: 0 = hero, 1 = metrics, … 7 = contact. */
  section: number;
  /** 0..1, how much of the viewport is covered by navy sections. */
  dark: number;
  /** Pointer in -1..1 screen space. */
  px: number;
  py: number;
  /** Skill symbol hovered in the DOM stack grid, if any. */
  hoverSkill: string | null;
  /** Bar values (0..1) the 3D chart should morph to, or null for idle. */
  bars: number[] | null;
  reduced: boolean;
  lite: boolean;
};

export const scene: SceneState = {
  section: 0,
  dark: 0,
  px: 0,
  py: 0,
  hoverSkill: null,
  bars: null,
  reduced: false,
  lite: false,
};

/** Section ids in scroll order; each maps to a camera station in the scene. */
export const SECTIONS = [
  "top",
  "metrics",
  "stack",
  "pipeline",
  "work",
  "about",
  "experience",
  "contact",
] as const;

/**
 * Pull the first "A vs B" pair of numbers out of a finding so the 3D and SVG
 * charts can show a real comparison from the project (never invented values).
 */
export function comparison(value: string): [number, number] | null {
  const m = value.match(/(-?\d+(?:[.,]\d+)?)\s*%?[^\d-]*?\bvs\b\s*(-?\d+(?:[.,]\d+)?)/i);
  if (!m) return null;
  const a = parseFloat(m[1].replace(",", ""));
  const b = parseFloat(m[2].replace(",", ""));
  if (!isFinite(a) || !isFinite(b)) return null;
  return [a, b];
}
