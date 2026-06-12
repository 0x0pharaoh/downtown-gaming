import type { CSSProperties } from "react";

/**
 * CSSProperties that also permits CSS custom properties (e.g. `--glow`).
 * This project's @types/react `CSSProperties` has no `--*` index signature,
 * so we widen it here instead of scattering `as unknown as` casts.
 */
export type CSSVars = CSSProperties & Record<`--${string}`, string | number>;
