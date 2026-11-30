"use strict";

function stabilize(initial) {
  const heights = [...initial];
  const seen = new Set();
  while (true) {
    const site = heights.findIndex(height => height >= 4);
    if (site === -1) return true;
    const key = heights.join(",");
    if (seen.has(key)) return false;
    seen.add(key);
    heights[site] -= 4;
    heights[(site + 1) % heights.length] += 2;
    heights[(site + heights.length - 1) % heights.length] += 2;
  }
}

function smallCycle(n) {
  const total = 2 * n;
  const counts = Array(n).fill(0);
  const histogram = Array(n).fill(0n);
  const factorial = [1n];
  for (let i = 1; i <= total; i++) factorial.push(factorial[i - 1] * BigInt(i));
  let stable = 0n;
  let accounted = 0n;
  function visit(site, left) {
    if (site + 1 < n) {
      for (let grains = 0; grains <= left; grains++) {
        counts[site] = grains;
        visit(site + 1, left - grains);
      }
      return;
    }
    counts[site] = left;
    const weight = factorial[total] / counts.reduce((product, h) => product * factorial[h], 1n);
    accounted += weight;
    const legalResult = stabilize(counts);
    if (legalResult) stable += weight;
    const pairs = counts.map(h => h >> 1);
    const index = pairs.reduce((sum, h, i) => sum + h * i, 0) % n;
    const mass = pairs.reduce((sum, h) => sum + h, 0);
    const target = (n * (n - 1) / 2) % n;
    if (mass === n) histogram[index] += weight;
    if (legalResult !== (mass < n || mass === n && index === target)) {
      throw new Error("Dynamics and invariant criterion disagree");
    }
  }
  visit(0, total);
  const denominator = BigInt(n) ** BigInt(total);
  if (accounted !== denominator) throw new Error("Placement mass mismatch");
  console.log({n, total, stable, denominator, histogram});
}

function oddCountDistribution(n, total) {
  let current = new Float64Array(n + 1);
  let next = new Float64Array(n + 1);
  current[0] = 1;
  for (let placed = 0; placed < total; placed++) {
    next.fill(0);
    for (let odd = placed % 2; odd <= Math.min(n, placed); odd += 2) {
      if (odd > 0) next[odd - 1] += current[odd] * (odd / n);
      if (odd < n) next[odd + 1] += current[odd] * ((n - odd) / n);
    }
    [current, next] = [next, current];
  }
  return current;
}

function wilson(count, trials) {
  const z = 1.959963984540054;
  const p = count / trials;
  const denominator = 1 + z * z / trials;
  const centre = (p + z * z / (2 * trials)) / denominator;
  const radius = z * Math.sqrt(p * (1 - p) / trials + z * z / (4 * trials ** 2)) / denominator;
  return [centre - radius, centre + radius];
}

function simulate(n, total, trials, seed) {
  // xoshiro128** with four explicitly supplied nonzero state words.
  let [a, b, c, d] = seed;
  const limit = 2 ** 32 - (2 ** 32 % n);
  function draw() {
    let word;
    do {
      const product = Math.imul(b, 5);
      word = Math.imul((product << 7) | (product >>> 25), 9) >>> 0;
      const shifted = b << 9;
      c ^= a;
      d ^= b;
      b ^= c;
      a ^= d;
      c ^= shifted;
      d = (d << 11) | (d >>> 21);
    } while (word >= limit);
    return word % n;
  }

  const heights = new Uint16Array(n);
  const target = (n * (n - 1) / 2) % n;
  const tieOdd = total - 2 * n;
  let stableBelow = 0;
  let ties = 0;
  let stableTies = 0;
  for (let trial = 0; trial < trials; trial++) {
    heights.fill(0);
    let odd = 0;
    let moment = 0;
    for (let grain = 0; grain < total; grain++) {
      const site = draw();
      const previous = heights[site]++;
      if (previous & 1) {
        odd--;
        moment += site;
      } else {
        odd++;
      }
    }
    if (odd > tieOdd) stableBelow++;
    if (odd === tieOdd) {
      ties++;
      if (moment % n === target) stableTies++;
    }
  }
  const dist = oddCountDistribution(n, total);
  const below = dist.slice(tieOdd + 1).reduce((sum, p) => sum + p, 0);
  const tie = dist[tieOdd];
  const estimated = below + tie * stableTies / ties;
  const correctedCI = wilson(stableTies, ties).map(p => below + tie * p);
  console.log({n, total, trials, seed, stableBelow, ties, stableTies,
    directEstimate: (stableBelow + stableTies) / trials,
    directCI: wilson(stableBelow + stableTies, trials),
    below, tie, estimated, correctedCI});
}

let lower = 2, upper = 2.5;
for (let i = 0; i < 55; i++) {
  const midpoint = (lower + upper) / 2;
  if (midpoint - 2.5 + Math.exp(-2 * midpoint) / 2 > 0) upper = midpoint;
  else lower = midpoint;
}
console.log({threshold: (lower + upper) / 2});
for (const n of [3, 4, 5]) smallCycle(n);
for (const total of [3968, 3995, 4021]) {
  simulate(1600, total, 250000, [0x7a12cef9, 0x42efa81c, 0xa76128fa, total]);
}
