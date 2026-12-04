# EDU Triadic State Model — version 6 (present only)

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

Net wealth w = 5·tan(π(wealth index − 1/2)) in annual essential baskets (10M n each, an explicit assumption). debt = max(0, −w) + an individual leverage draw scaled by pressure; assets = w + debt.

## v6 — bounded observation read-out

The equilibrium solver is unchanged. What changed is the **read-out**: the solved x is re-read through a monotone soft cap

    cap(x) = sign(x)·|x| / (1 + (|x|/b)^p)^(1/p),   b = .93, p = 10

before mapping to indices. The map is the identity to within ~2% for |x| ≤ .8 and has the strict asymptote |cap(x)| < b, so:

- every displayed 資産指数・健康指数・権威指数 stays inside (3.5, 96.5) — no more 99.x pile-up at the top of the rankings,
- net wealth is bounded: |w| ≤ 5·tan(π·.035) ≈ 44 baskets (≈4.4億 n). The v5 inverse (identical formula, unbounded) let a handful of top people reach billions of n — the power holders' asset numbers were effectively artifacts of the tail, which read as a bug rather than a heavy tail,
- order is preserved exactly, so percentiles and rankings are unchanged in shape,
- the inverse is exact and single-line on the client: wealthIndex(w) = 0.5 + atan(w/5)/π (already used everywhere) recovers the displayed index, so cards, detail panels and analytics stay mutually consistent.

## Why v5 (retained)

The v4 dynamics drove many people to exactly 0 or 100 (boundary saturation from unbounded drift and the cubic vertex). In v5 the tanh self-consistency and the bounded three-point term keep the equilibrium in the interior.

## Guarantees (tests)

Deterministic for a given instant; converged; three-point term equals the finite-difference gradient and is bounded; contraction condition; every axis strictly inside the soft cap (no value ≥ 96.5, no |w| above ≈44 baskets); assets − debt = w; debt ≥ 0; names, gender identity and sexual orientation never enter.

Values are a synthetic model of the fictional world, not canon figures. Names and aliases come from edutext (identity.json, scripts/sync-edutext-identity.py). Gender and birthdays shown next to the model values come from the canon ledger (C001–C186) and labelled estimates — see src/domains/wiki/character-profiles.ts; they never enter this computation.
