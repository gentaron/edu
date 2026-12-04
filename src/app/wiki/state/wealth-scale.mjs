/**
 * Wealth scale — shared by the living model, the API and the client.
 *
 * Earlier builds displayed raw net wealth through an unbounded Cauchy-type
 * inverse (w = 5·tan(π(wi − 1/2))). Anyone whose wealth index drifted near 0
 * or 1 — a handful of random draws per equilibrium, often the very figures a
 * reader opens first — exploded to astronomic "純資産/総資産" numbers. The
 * scale is now a bounded, strictly monotonic tanh mapping with an exact
 * closed-form inverse:
 *
 *   forward : w = W_MAX · tanh( 8·(wi − 1/2) / 6 )      (baskets of 10M n)
 *   inverse : wi = 1/2 + (6 · atanh(w / W_MAX)) / 8     (|w| < W_MAX)
 *
 * Properties:
 * - |w| < W_MAX for every index in (0, 1): displayed money stays finite and sane
 * - strictly monotonic; mid-range stays near-linear, only extreme tails saturate
 * - the wealth INDEX itself is untouched (it lives in x-space), so no pile-up
 *   is introduced at 0/100 — the "no boundary pile-up" guarantee still holds
 * - deterministic and dependency-free (safe to import from client components)
 */

/** Hard scale of the tanh mapping (baskets of 10M n). |w| stays below ≈0.59·W_MAX for wi∈(0,1). */
export const W_MAX = 40_000

/** Net wealth in baskets for a wealth index wi ∈ [0, 1]. */
export function wealthFromIndex(wi) {
  const z = 8 * (Number(wi) - 0.5)
  if (!Number.isFinite(z)) return 0
  return W_MAX * Math.tanh(z / 6)
}

/** Wealth index for a net wealth w in baskets. Clamped so legacy snapshot values never yield NaN. */
export function indexFromWealth(w) {
  const v = Number(w)
  if (!Number.isFinite(v)) return 0.5
  const c = Math.max(-0.999 * W_MAX, Math.min(0.999 * W_MAX, v))
  const wi = 0.5 + (6 * Math.atanh(c / W_MAX)) / 8
  return Math.max(0.001, Math.min(0.999, wi))
}
