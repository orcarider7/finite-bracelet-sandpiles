# The fixed-total critical window on a bracelet sandpile

On a finite sinkless cycle at capacity, the classical cyclic residue distinguishes stabilizing from nonstabilizing initial states. This note computes its contribution to the stabilization probability when the total number of independent uniform deposits is fixed and each cycle edge has fixed multiplicity $b\ge2$. Fey, Levine and Wilson give the center of the window for $b=2$ through their infinite-volume threshold calculation. The finite result combines the local probability of reaching capacity with a bound on the probability of one particular residue at that block count. [Fey, Levine and Wilson, Section 3](https://arxiv.org/pdf/1001.3401#page=9) · [Casartelli et al., Section 3](https://arxiv.org/pdf/cond-mat/0502208#page=4)

## Result

For $H\sim\operatorname{Pois}(\lambda)$, put $Y=\lfloor H/b\rfloor$ and $\mu_b(\lambda)=\mathbb E Y$. Write $\lambda_b$ for the unique solution of $\mu_b(\lambda_b)=1$. Define

$$
q_b=\mu_b'(\lambda_b)
    =\Pr_{\lambda_b}(H\equiv b-1\pmod b),\qquad
\sigma_b^2=\operatorname{Var}_{\lambda_b}(Y)-\lambda_b q_b^2.
$$

Fix $b\ge 2$ and $x\in\mathbb R$. On a cycle of $n$ vertices place $t=\lfloor\lambda_b n+x\sqrt n\rfloor$ grains. Then $\sigma_b>0$ and

$$
\Pr(\text{stabilization})\longrightarrow \Phi(-xq_b/\sigma_b).
$$

Let $K$ be the total number of mobile blocks. The exact contribution from the tie $K=n$ satisfies

$$
\Pr(\text{stabilization})-\Pr(K<n)
   \sim \frac{\phi(xq_b/\sigma_b)}{\sigma_b n^{3/2}},
$$

where $\Phi$ and $\phi$ are the standard normal distribution function and density. The two probabilities here refer to the same fixed-total experiment.

## Proof

At vertex $j$, write the height as $bY_j$ plus a remainder. The remainder stays fixed and the blocks follow the usual cycle toppling rule. Set $M=\sum_{j=0}^{n-1} jY_j\bmod n$. The [finite criterion](README.md#a-finite-criterion-for-any-edge-multiplicity) gives stabilization when $K<n$, or when $K=n$ and $M\equiv n(n-1)/2\bmod n$.

Take independent $H_j\sim\operatorname{Pois}(\lambda_n)$ with $\lambda_n=t/n$, and write $T=\sum_jH_j$ and $K=\sum_j\lfloor H_j/b\rfloor$. Conditioning on $T=t$ gives the multinomial law of the fixed-total experiment. Poisson differentiation gives

$$
\mu'_b(\lambda)=\mathbb E_\lambda\!\left[
\left\lfloor (H+1)/b\right\rfloor-\left\lfloor H/b\right\rfloor\right],
\qquad
\operatorname{Cov}_\lambda(H,Y)=\lambda\mu_b'(\lambda).
$$

The derivative is positive for $\lambda>0$, $\mu_b(0)=0$, and $\mu_b(\lambda)\ge (\lambda-b+1)/b$. This establishes the claimed unique threshold. For $b\ge2$ the support contains $(0,0),(1,0),(b,1)$, so the covariance matrix of $(H,Y)$ is positive definite and its lattice span is $\mathbb Z^2$. Its conditional Gaussian variance at $\lambda_b$ is therefore $\sigma_b^2>0$.

### Conditioning on the grain count

Let $\Sigma$ be the covariance matrix at $\lambda_b$, $g_\Sigma$ its centred Gaussian density, and $y_k=(k-n\mu_b(\lambda_n))/\sqrt n$. Fourier inversion gives

$$
n\,\Pr(T=t,K=k)=g_\Sigma(0,y_k)+o(1)
$$

uniformly in integral $k$. To see this, centre the two-dimensional characteristic function and integrate its $n$th power on $[-\pi,\pi]^2$, with phase determined by $(T-n\lambda_n,K-n\mu_b(\lambda_n))$. The three support points above imply that the uncentred function has modulus one only at the origin on the torus. Thus outside a fixed small neighbourhood it is bounded in modulus by $\rho<1$, uniformly for $\lambda_n$ near $\lambda_b$. Inside that neighbourhood, the Taylor expansion at the origin gives a uniform bound $\exp(-c\|(u,v)\|^2)$ in modulus. After rescaling by $\sqrt n$, the centred $n$th power converges in $L^1$ to the Gaussian characteristic function. The Fourier phases have modulus one, giving the uniform error. This argument uses finite moments uniformly in a compact interval of Poisson means.

The denominator $\Pr(T=t)\sim(2\pi n\lambda_b)^{-1/2}$ follows from the Poisson mass at its mean. Dividing and summing over bounded intervals of $y_k$ gives convergence to a centred normal distribution with variance $\sigma_b^2$. Letting the intervals increase gives tightness, since the limiting normal density has mass one. At fixed $x$, Taylor expansion gives $n\mu_b(\lambda_n)=n+xq_b\sqrt n+O_x(1)$, including the effect of rounding $t$ down. Thus $y_n\to-xq_b$, which proves the limit for $K<n$. The same local estimate gives

$$
\Pr(K=n\mid T=t)\sim\frac{\phi(xq_b/\sigma_b)}{\sigma_b\sqrt n}.
$$

### The tie residue

Write $p_h=\Pr(H_j=h)$ under Poisson mean $\lambda_n$, and $f(u,v)=\mathbb E e^{i(uH_j+vY_j)}$. The terms pairing $H_j=0,b$ in $|f|^2$ give

$$
|f(u,v)|\le \exp[-p_0p_b(1-\cos(bu+v))].
$$

For $1\le\ell<n$, insert the character $e^{2\pi i\ell M/n}$ in the inversion that selects $T=t,K=n$. Its factors are $f(u,v+2\pi\ell j/n)$. The cosines in the product bound sum to zero for every nonzero $\ell\bmod n$, so the integrand has modulus at most $\exp(-np_0p_b)$. A finite Fourier inversion in $M$ then gives

$$
\left|\Pr(M=r,T=t,K=n)-\frac1n\Pr(T=t,K=n)\right|
\le \exp(-np_0p_b)
$$

for every residue $r$. The joint probability in the denominator is of order $1/n$ at fixed $x$, by the local limit above. As $p_0p_b$ stays positive, the conditional probability of each residue is $1/n+O_x(ne^{-cn})$ for some $c>0$. Multiplying the probability of the required residue by the tie mass proves the stated correction and completes the stabilization limit.

For $b=1$, $K=t$. Stabilization has probability one below $t=n$ and zero above it. At $t=n$, $M$ is a sum of independent uniform vertex labels modulo $n$, so the probability is exactly $1/n$.

## Doubled edges

For $b=2$, put $q(\lambda)=(1-e^{-2\lambda})/2$. The number of blocks is $(H-\mathbf1_{\{H\text{ odd}\}})/2$, which gives

$$
\lambda_2=2+q(\lambda_2),\qquad
q_2=q(\lambda_2),\qquad
\sigma_2^2=\frac{1-(1+4\lambda_2)e^{-4\lambda_2}}{16}.
$$

This recovers the threshold $\lambda_2\approx2.4966080943$ of the original paper. The window scale in the grain count is $\sigma_2\sqrt n/q_2$, with $\sigma_2/q_2\approx0.5032877943$.

Run <code>python check_window.py</code> for a deterministic numerical check of the doubled-edge case at $n=1600$. The code evolves the distribution of the number $O$ of odd occupancies. A uniform deposit changes $O$ to $O+1$ with probability $(n-O)/n$, or to $O-1$ with probability $O/n$. At fixed $t$, $K=(t-O)/2$, so this calculation gives $\Pr(K<n)$ and $\Pr(K=n)$ separately. The numerical check uses no sampling and does not require exact residue probabilities. Run <code>python check.py</code> for the exact small-cycle tests, including the residues.

## Sources and scope

The mobile-block reduction and the doubled-edge critical density come from Fey, Levine and Wilson. The result here concerns the fixed-total, sinkless finite cycle. Janson gives general conditional normal limit results for independent pairs under a sum constraint. The local estimate and the cyclic residue calculation are proved above for this model. Searches combining “bracelet sandpile” with “central limit”, “Gaussian”, “critical window” and “finite-size scaling” did not turn up this same fixed-total stabilization law or the residue estimate. Priority remains open. [Janson (2001)](https://www2.math.uu.se/~svantejs/papers/sj132.pdf)

Yingbo Sun (orcarider7) maintains this note. OpenAI Codex assisted with the proof, verification code, literature checks and drafting.
