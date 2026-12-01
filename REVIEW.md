# Technical review record

The four AI checks below cover the [critical-window note](critical-window.md). Journal peer review remains pending.

- **Astra** independently checked the conditional limit and cyclic Fourier argument. It confirmed that the term of order $n^{-3/2}$ measures the difference from the exact strict probability $\Pr(K<n)$.
- **Terra** checked full lattice span and the uniform sweep over nonzero Fourier characters. It ran both Python checks and clarified that the large-cycle recurrence computes $\Pr(K<n)$ and $\Pr(K=n)$.
- **Sol** independently derived the conditional Gaussian and exponential residue bound, and reproduced the three small-cycle stabilization fractions.
- **Gemini** (Auto) reviewed the supplied proof, located the doubled-edge threshold in Fey, Levine and Wilson, and checked the role of rounding and the domain of the asymptotic. The revised proof makes the bounded centering shift explicit. The statement fixes $x$ and gives a leading equivalent. The critical-window note reports numerical checks from its two Python scripts.

## Full preprint

- **Astra** checked the uniform absolute joint bound over all block counts, including rare and impossible counts, and identified the Quine–Robinson work on occupancy limits.
- **Terra** checked finite stabilization, the bounded-window estimates, and the first-failure limit.
- **Sol** checked the joint bound and verified the four-site counts by partitions of the block count. It checked bibliographic details.
- **Gemini** checked the supplied proof. Its questions about the residue sum and the sign of a rotation led to an explicit single-residue application and a precise rotation convention.

These were technical checks by AI models. [Full preprint](paper/bracelet-ecp.pdf)

## Independent reproduction

A separate Sol session received the original paper and the experimental setup. It had no access to this repository, the preprint, the earlier code, or the expected counts. It wrote a separate JavaScript implementation and reproduced the doubled-edge threshold $\lambda_2=2.4966080943239515$.

The exact simulation fired one eligible site at a time and classified a repeated configuration as nonstabilizing. Integer multinomial weights gave $639/729$, $60{,}128/65{,}536$ and $9{,}294{,}325/9{,}765{,}625$ for the three-, four- and five-site cycles with twice as many grains as sites. At four sites the four residue counts on the capacity event were $1824,1792,2912,1792$, so the success probability at capacity was $2912/8320=7/20$.

The independent recurrence for the number of odd sites uses floating-point arithmetic. At $n=1600,\ t=3995$, it gave $\Pr(K<n)=0.471916331748293$ and $\Pr(K=n)=0.039889598430423$. Substituting these into $\Pr(K<n)+\Pr(K=n)/n$ gives approximately $0.471941262747312$. The analytic residue error in this approximation is bounded by $\exp(-np_0p_2)/\Pr(\operatorname{Pois}(t)=t)$, below $3.3\times10^{-13}$ at these parameters, separately from floating-point rounding. The seeded simulation recorded 12 successful ties among 9,983 sampled ties, so the Monte Carlo estimate of the small correction is noisy. The small-cycle residue counts use exact enumeration.

Run <code>node reproduce_blind.js</code> to reproduce the independent check, including 250,000 seeded draws at each of three totals. [JavaScript implementation](reproduce_blind.js) · [Original paper, Section III](https://arxiv.org/abs/1001.3401)

## Parity endpoints

The [follow-up note](paper/parity-endpoints.md) concerns the conditional residue distribution at total grain counts $2n$ and $3n$. Its exact Python check compared labelled-placement dynamic programming with direct enumeration in 12 cases and verified the strict maximum and the $1/n$ comparison in all 56 tested cases. A separate Codex session matched all 414 residue counts for $n=3,\ldots,20$ against a Fourier reconstruction using rational series coefficients and Ramanujan sums.

- **Astra** checked the endpoint conditioning, uniform convergence of the Euler products, the phase identity and strict uniqueness.
- **Terra** checked the Fourier normalization and signs for composite sizes and directly enumerated small cases for both parities.
- **Sol** independently computed all labelled residue counts for $n=3,4,5$ at both endpoints. It also checked the legal stabilization criterion used by the note.
- **Gemini** reviewed the proof as supplied in text. Its initial response questioned the sign calculation and asked for a justification of coefficient extraction from the infinite product. The note now gives the common sign explicitly and derives a positive lower bound in every finite partial product. Gemini confirmed the revised paragraph using Cauchy's coefficient formula.

These are AI technical reviews. The note has not undergone journal peer review.
