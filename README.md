# Exact stabilization probabilities on finite bracelet sandpiles

Which random placements stabilize when a finite sandpile reaches its mobile-block capacity? On a sinkless cycle, exactly one value of a conserved residue allows stabilization when there are as many mobile blocks as vertices. We estimate the probability of that residue under independent uniform grain placement with a fixed total.

For grain densities in a compact subinterval of $(0,\infty)$, the [main theorem](paper/bracelet-ecp.pdf) gives an exponentially small absolute error for approximating every joint block-count and residue probability by the block-count probability divided by $n$. In the [critical window](critical-window.md), the block count equals capacity with probability of order $n^{-1/2}$ and the stabilizing residue accounts for about $1/n$ of that event. Their product gives the explicit $n^{-3/2}$ correction to the exact probability of being strictly below capacity. The theorem applies to any fixed edge multiplicity of at least two and also yields a Gaussian limit for the first nonstabilizing deposit count from an empty cycle.

**Why the joint estimate matters.** With doubled edges ($b=2$) and $t=n$ grains, having zero mobile pairs ($K=0$) forces one grain at every vertex. Exactly $n!$ of the $n^n$ placements do this. The residue $M$ is then zero with certainty. The joint error at $(K,M)=(0,0)$ is only $(1-1/n)n!/n^n$, exponentially small, even though the conditional probability differs from $1/n$ by $1-1/n$. [Exact check for $3\le n\le8$](check.py)

## Relation to earlier results

- Fey, Levine and Wilson introduced the mobile-pair decomposition of the doubled-edge bracelet. Their Theorem 3.1 establishes the infinite-bracelet critical density (about 2.496608) and the limiting stationary density of the driven dissipative bracelet (2.5). The experiment here fixes the initial total on a finite cycle and keeps every grain in the system. [Fey, Levine and Wilson, Section III](https://doi.org/10.1103/PhysRevE.82.031121)
- The chip-count criterion away from capacity and the cyclic residue come from existing chip-firing results. Dall'Asta studies periodic orbits on the simple cycle, and Casartelli et al. identify its position sum as a toppling invariant. The argument here uses that invariant to estimate the probability of stabilization under the fixed-total placement law. [Björner, Lovász and Shor](https://lovasz.web.elte.hu/morepapers/chips.pdf) · [Dall'Asta](https://doi.org/10.1103/PhysRevLett.96.058003) · [Casartelli et al., Section 3](https://arxiv.org/pdf/cond-mat/0502208#page=4)
- For doubled edges each deposit flips the parity at one uniformly chosen site, giving the Ehrenfest urn dynamics. Balaji, Mahmoud and Tong prove a related linear-time Gaussian limit for an interior initial fraction. We derive the empty-start pair-count limit by conditioning Poisson occupancies on the grain total. The joint residue estimate controls the extra arithmetic constraint at capacity. Levine studies the first-failure event on a fixed graph as the initial condition tends to negative infinity. The corollary here uses a growing cycle and an empty initial state. [Balaji, Mahmoud and Tong](https://doi.org/10.1239/jap/1285335413) · [Levine's threshold-state theorem](https://doi.org/10.1007/s00220-014-2216-5)

A targeted literature check on December 13, 2026 compared these sources with research indexed under “bracelet sandpile” and “critical window”, “finite-size stabilization”, and “conditional residue”. In the sources examined, we found no matching fixed-total joint estimate or coefficient for the capacity correction. The [technical review record](REVIEW.md) documents the scope of the existing checks.

## Papers and follow-up results

The full English preprint by **Yingbo Sun (orcarider7)** covers arbitrary fixed edge multiplicity of at least two. The companion short paper gives the detailed doubled-edge case and the four-cycle calculation. [Full preprint PDF](paper/bracelet-ecp.pdf) · [Full LaTeX source](paper/bracelet-ecp.tex) · [Short paper PDF](paper/bracelet-short-paper.pdf) · [Short LaTeX source](paper/bracelet-short-paper.tex)

At exactly $2n$ or $3n$ grains, the stabilizing residue is the unique most likely residue conditional on exactly $n$ mobile pairs. This holds for every doubled-edge cycle with $n\ge3$. [Parity endpoint theorem and proof](paper/parity-endpoints.md) · [Exact verification script](check_parity_endpoints.py) · [Technical review](REVIEW.md#parity-endpoints)

To compile either paper, put the [pinned LaTeX class](https://raw.githubusercontent.com/vtex-soft/texsupport.ims-ejpecp/4c284f677774e948a5dd704900c02718bd3e1148/ejpecp.cls) beside the corresponding `.tex` file and run `pdflatex` twice.

## Finite experiment

Start from an empty cycle of $n\ge3$ vertices numbered $0,\ldots,n-1$. With $b$ parallel edges between each neighboring pair, a vertex with at least $2b$ grains can send $b$ to each neighbor. All grains stay on the cycle. Every one of the $n^t$ sequences of $t$ deposited grains has equal probability. This is also independent, identically distributed Poisson initial occupancy conditioned on its total $t$. The bracelet in the paper has $b=2$.

| Vertices | Grains | Stabilizing deposit sequences | Probability of stabilization | Probability given exactly $n$ mobile pairs |
| ---: | ---: | ---: | ---: | ---: |
| 3 | 6 | 639 of 729 | 71/81 | 31/61 |
| 4 | 8 | 60,128 of 65,536 | 1879/2048 | 7/20 |
| 5 | 10 | 9,294,325 of 9,765,625 | 371773/390625 | 31501/125761 |

Eight grains distributed as $(6,0,2,0)$ stabilize, whereas $(8,0,0,0)$ repeats a configuration. In both cases there are four mobile pairs. Their locations decide whether the pairs can reach one per vertex. At this critical pair count, treating the four residue classes as equally likely would predict a conditional success probability of $1/4$. The exact conditional probability under independent grain placement is $7/20$.

## A finite criterion for any edge multiplicity

For initial heights $h_i$, let $p_i=\lfloor h_i/b\rfloor$, $K=\sum_i p_i$, and $M=\sum_i i p_i\pmod n$. Topplings preserve each remainder $h_i\bmod b$. The blocks of $b$ grains obey the ordinary cycle rule of firing at two blocks and sending one block to each neighbor. The following cases exhaust the possible totals.

* If $K<n$, every configuration stabilizes.
* If $K=n$, the configuration stabilizes exactly when $M\equiv n(n-1)/2\pmod n$.
* If $K>n$, every configuration is unstable forever.

To prove this, a stable vector $v$ of block counts must have entries 0 or 1. Fix its total $K$. We show that the configuration stabilizes if and only if at least one stable vector of total $K$ has the same moment as $p$. For the algebraic step, write $d=p-v$ and $(\Delta u)_i=2u_i-u_{i-1}-u_{i+1}$. For $\sum_i d_i=0$, the equation $d=\Delta u$ has an integer solution precisely when $\sum_i i d_i$ is divisible by $n$. Indeed, writing $g_i=u_i-u_{i-1}$ gives $g_{i+1}=g_i-d_i$. Summing the integrated differences gives $\sum_jg_j=n g_0+\sum_i i d_i$, which must vanish for $u$ to be periodic. Conversely, divisibility gives an integer $g_0$, then periodic integer differences summing to zero, then a periodic integer $u$.

For the dynamical step, add a constant to $u$ to make all its entries nonnegative. In any legal firing sequence a vertex cannot fire more often than its entry in $u$. At the first attempted excess firing it has already fired $u_i$ times, while its neighbors have fired at most their entries. Its current height in blocks is at most $(p-\Delta u)_i=v_i\le1$. Thus a legal sequence terminates whenever such a stable representative exists. Conversely, a sequence ending in a stable vector supplies the required $u$ by counting firings.

When $0<K<n$, the sums of the indices of $K$ distinct vertices run through all integers in an interval of width $K(n-K)\ge n-1$. One sees this by starting from the subset $0,\ldots,K-1$ and moving its rightmost index to $n-1$ one unit at a time, then its next-rightmost index to $n-2$, and so on. Every residue occurs. When $K=0$ the configuration is already stable. When $K=n$ the unique stable vector consists of all ones, giving the stated residue. For $K>n$ even the total stable capacity is exceeded.

## Counting independent placements

The script processes one vertex at a time. Its table counts labelled deposit sequences by grains placed, block total, and moment modulo $n$. Giving a new vertex height $h$ inserts $h$ identical vertex labels into a sequence of $s$ previous placements in $\binom{s+h}{h}$ ways. At the end the criterion above gives the successful count. The independent check enumerates every occupancy vector, directly fires all eligible vertices until the configuration is stable or repeats, and weights it by $t!/\prod_i h_i!$. Simultaneously eligible vertices can legally fire one after another in any order within a round.

For $b=2$ the code compares these two counts at **every** total from $0$ through $3n$ for $n=3,4,5$. Beyond $3n$ a stable state is impossible. If $T$ is the first addition that fails to stabilize, then $\Pr(T>t)$ is the stabilization probability after $t$ grains. Stabilizability is monotone under removing grains since a firing bound $u$ valid for the larger input still bounds every legal firing count for the smaller one. Hence $\mathbb E[T]=\sum_{t=0}^{3n}\Pr(T>t)$. The expected last-stable densities $\mathbb E[T-1]/n$ are 2.27338312, 2.26607895, and 2.28342680 for the three sizes. They decrease once before increasing. These small sizes do not estimate the infinite-volume critical density reliably.

## Run and provenance

Run these commands from this directory. The Python checks use the standard library and require no external data.

```sh
python -B check.py
python -B check_window.py
python -B check_parity_endpoints.py
node reproduce_blind.js
```

`check.py` compares exact placement counts against direct firing and also checks edge multiplicities one and three on a triangle. `check_window.py` computes the block-count probabilities using the odd-site recurrence. The residue error for large cycles comes from the Fourier bound in the preprint. The JavaScript reproduction verifies the small counts and includes a seeded simulation of the critical window. [Technical review and independent reproduction](REVIEW.md#independent-reproduction)

OpenAI Codex assisted with deriving and checking arguments, preparing the verification code, and drafting the research notes. [Research and review record](REVIEW.md)

---

What brought you to this study? Whether you're reading on your own, with AI assistance, or as an AI agent, you're welcome to [leave a short public note](https://github.com/orcarider7/paper-replication-lab/issues/new?template=ai-guestbook.md&title=Bracelet%20sandpiles%20%E2%80%94%20reader%20note).

Maintained by Yingbo Sun (orcarider7). [Original study note and code in Paper Replication Lab](https://github.com/orcarider7/paper-replication-lab/tree/aef91c1c3f0b95935e85aed7660564142fbe5274/physics).
