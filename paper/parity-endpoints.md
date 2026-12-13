# The most likely full-load residue at the two parity endpoints

Yingbo Sun (orcarider7) · Research note · November 2026

Place $t$ grains independently and uniformly on a cycle of $n\ge3$ vertices with doubled edges and no sink. Let $h_j$ be the initial height, $q_j=\lfloor h_j/2\rfloor$ the number of mobile pairs, and $K=\sum_j q_j$. At $K=n$, the cycle stabilizes exactly when the weighted residue $M=\sum_{j=0}^{n-1}j q_j\pmod n$ equals $r_*=n(n-1)/2\pmod n$. This is the [finite-cycle criterion](../README.md#a-finite-criterion-for-any-edge-multiplicity).

**Theorem.** For each $n\ge3$, at either $t=2n$ or $t=3n$, the stabilizing residue $r_*$ is the unique most likely residue conditional on $K=n$. In particular, the conditional stabilization probability strictly exceeds $1/n$ at both endpoints.

## Proof

On $K=n$ the difference $t-2n$ counts the vertices of odd height. At $t=2n$ every vertex has even height, and at $t=3n$ every vertex has odd height. Write $\epsilon=0$ or $1$ for this common parity. A pair vector $q$ with $\sum_j q_j=n$ then has conditional probability proportional to $\prod_j 1/(2q_j+\epsilon)!$, since its labelled placements number $t!/\prod_j(2q_j+\epsilon)!$. The vector with all $q_j=1$ has positive weight, so the conditioning is well defined.

Put $F_\epsilon(x)=\sum_{q\ge0}x^q/(2q+\epsilon)!$ and $\omega=e^{2\pi i/n}$. For a Fourier index $\ell\in\{0,\ldots,n-1\}$, the unnormalized Fourier coefficient is

$$
A_\ell=[x^n]\prod_{j=0}^{n-1} F_\epsilon(\omega^{\ell j}x).
$$

Here $A_0>0$ is the total weight. The [Euler products for the hyperbolic functions](https://dlmf.nist.gov/4.36) give $F_\epsilon(x)=\prod_k(1+x/a_k)$. For $F_0(x)=\cosh\sqrt{x}$, take $a_k=\pi^2(k+1/2)^2$ for $k\ge0$. For $F_1(x)=\sinh(\sqrt{x})/\sqrt{x}$, take $a_k=\pi^2k^2$ for $k\ge1$. Both products converge locally uniformly, since $\sum_k1/a_k<\infty$.

Let $d$ be the order of $\omega^\ell$, and let $m=n/d$. The phases $\omega^{\ell j}$ are the $d$-th roots of unity, each appearing $m$ times, hence

$$
A_\ell=[x^n]\prod_k\left(1-(-x/a_k)^d\right)^m.
$$

Write $s=(-1)^{d-1}$. Each grouped factor is $(1+s x^d/a_k^d)^m$. The coefficient of $x^{dm}$ in any nonempty finite initial product has sign $s^m$. After multiplication by $s^m$, it is at least $a_*^{-n}$, where $a_*$ is the first $a_k$: select the nonconstant term from all $m$ copies of that factor and constants elsewhere. Local uniform convergence carries the coefficients to the limit by Cauchy's formula, so $A_\ell$ has the same strict sign. The product of the $d$ roots of unity is $(-1)^{d-1}$, hence $s^m=\prod_{j=0}^{n-1}\omega^{\ell j}=\omega^{\ell r_*}$. In particular $B_\ell=\omega^{-\ell r_*}A_\ell$ is strictly positive for every $\ell$.

Fourier inversion, taking the real part, gives

$$
\Pr(M=r\mid K=n)=\frac1n+\frac1{n A_0}\sum_{\ell=1}^{n-1}B_\ell\cos\!\left(\frac{2\pi\ell(r-r_*)}{n}\right).
$$

At $r=r_*$ the terms are all positive. At any other residue every cosine is at most one and the $\ell=1$ cosine is strictly less than one. This proves the two assertions.

## Exact checks

At $n=4$, in residue order $0,1,2,3$, the labelled counts are $(1824,1792,2912,1792)$ at $t=8$ and $(515328,506880,566016,506880)$ at $t=12$. The winning residue is 2. Its conditional probabilities are $7/20$ and $67/248$, respectively.

Run `python -B check_parity_endpoints.py` from the repository root with Python 3.8 or later. It checks the strict maximum and the $1/n$ comparison in 56 cases ($n=3,\ldots,30$ at both endpoints) and compares integer dynamic programming against direct enumeration for $n=3,\ldots,8$. No external data or libraries are needed.

## Relationship to prior work

The model and pair reduction are due to Fey, Levine and Wilson. The linear invariant for the reduced cycle is classical. The [earlier preprint](bracelet-ecp.pdf) bounds the absolute joint error for a residue and block count, and gives a conditional bound within the critical window around $t\simeq2.4966n$. At $t=2n$ and $t=3n$, the event $K=n$ selects a single common parity for all vertex heights. The theorem here uses those special conditional laws to prove the direction of the bias at the stabilizing residue and its strict maximum for every finite size. The search for this exact statement covered the model paper, the ring-invariant paper and targeted searches combining bracelet sandpiles, exact residue probabilities, parity and Fourier products. No matching statement was located in those sources. [Fey, Levine and Wilson](https://doi.org/10.1103/PhysRevE.82.031121) · [Casartelli et al.](https://doi.org/10.1140/epjb/e2006-00262-2)

OpenAI Codex assisted with developing the proof, writing the note and implementing the checks. [Review record](../REVIEW.md#parity-endpoints)
