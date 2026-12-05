# EDU Triadic State Model — version 5 (present only)

The Wiki shows only where each contemporary stands **now**. There is no time stepping, burn-in, history, scenario or time slider anywhere. Earlier versions (v1–v4) integrated 180+ days of stochastic dynamics; they are withdrawn.

## What is computed

For the 1,706 E528 contemporaries in the non-numeric edutext registry, the state x = (x_h, x_w, x_a) ∈ (−1, 1)³ is the self-consistent mean-field equilibrium in today's environment:

    −E(x) = Σ_k b_k x_k + Σ_{k<l} J_kl x_k x_l + g·x_h·x_w·x_a + γ Σ_k x_k m_k
    x_k = tanh(∂(−E)/∂x_k)

- health h = (1+x_h)/2, wealth index = (1+x_w)/2, authority/reputation a = (1+x_a)/2
- b_k: today's regional care, pressure and opportunity (canon 197-day planetary and 29-year binary phases at this instant), trait expression, plus one stable individual draw per person seeded only by the registry ID (FNV-1a)
- J (h–w .22, h–a .16, w–a .26): symmetric pairwise coupling
- g = .30: the three-point term. It enters axis k as g × (product of the other two axes), equals the exact gradient of g·x_h·x_w·x_a, is bounded by |g|, and vanishes when either partner axis is neutral
- γ = .20: peers (mean of six social-graph neighbours); regional means feed back into services
- max row sum of J + |g| + γ = 0.98 < 1, so the damped fixed-point iteration is a contraction in the interior and the equilibrium is unique; it is solved to residual < 1e−10 (≈120 iterations, ≈0.2 s for everyone)

Net wealth w uses the **bounded scale** in `wealth-scale.mjs`:

    w = W_MAX · tanh( 8·(wi − 1/2) / 6 )      (baskets of 10M n each, W_MAX = 40,000)
    wi = 1/2 + (6 · atanh(w / W_MAX)) / 8     (exact inverse, |w| < W_MAX)

The mapping is strictly monotonic and finite for every index in (0, 1): near-linear through the mid-range with softly saturating tails, so displayed 純資産/総資産/負債 stay in a sane band (≈ ±2,300億 n) for every person — the previous display transform w = 5·tan(π(wi − 1/2)) was a Cauchy-type inverse whose tails exploded toward ±millions of baskets and produced astronomic figures for a few randomly drawn near-boundary indexes, most visibly on power holders' pages. The leverage draw is additionally capped at 4 so the debt term stays bounded. The wealth **index** itself still lives in x-space and is untouched, so the no-boundary-pile-up guarantee below is unchanged. debt = max(0, −w) + an individual leverage draw scaled by pressure; assets = w + debt.

## Why v5

The v4 dynamics drove many people to exactly 0 or 100 (boundary saturation from unbounded drift and the cubic vertex). In v5 the tanh self-consistency and the bounded three-point term keep about 1% at the extremes (tests require < 3%). The bounded wealth scale (wealth-scale.mjs) additionally removes the unbounded money tail.

## Guarantees (tests)

Deterministic for a given instant; converged; three-point term equals the finite-difference gradient and is bounded; contraction condition; no boundary pile-up; assets − debt = w and debt ≥ 0 for every person; names, gender identity and sexual orientation never enter.

Values are a synthetic model of the fictional world, not canon figures. Names and aliases come from the EDU Text canon registry (identity.json, scripts/sync-edutext-identity.py); gender and birthday display fields come from the display-only character-profile module and are never model inputs.
