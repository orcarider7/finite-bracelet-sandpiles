# Technical review record

The four AI checks below cover the [critical-window note](critical-window.md). Journal peer review remains pending.

- **Astra** independently checked the conditional limit and cyclic Fourier argument. It confirmed that the term of order $n^{-3/2}$ measures the difference from the exact strict probability $\Pr(K<n)$.
- **Terra** checked full lattice span and the uniform sweep over nonzero Fourier characters. It ran both Python checks and clarified that the large-cycle recurrence computes $\Pr(K<n)$ and $\Pr(K=n)$.
- **Sol** independently derived the conditional Gaussian and exponential residue bound, and reproduced the three small-cycle stabilization fractions.
- **Gemini** (Auto) reviewed the supplied proof, located the doubled-edge threshold in Fey, Levine and Wilson, and checked the role of rounding and the domain of the asymptotic. The revised proof makes the bounded centering shift explicit. The statement fixes $x$ and gives a leading equivalent. The reported numerical verification in this repository comes from the two scripts linked in the note.
