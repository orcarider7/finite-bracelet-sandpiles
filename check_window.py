"""Check the doubled-edge critical window by the odd-occupancy recursion."""

from math import exp, floor, sqrt
from statistics import NormalDist


def critical_parameters():
    density = 2.5
    for _ in range(15):
        density = (5 - exp(-2 * density)) / 2
    slope = (1 - exp(-2 * density)) / 2
    sigma = sqrt(1 - (1 + 4 * density) * exp(-4 * density)) / 4
    return density, sigma / slope


def odd_occupancy_distributions(vertices, totals):
    probabilities = [1.0] + [0.0] * vertices
    up = [(vertices - odd) / vertices for odd in range(vertices + 1)]
    down = [odd / vertices for odd in range(vertices + 1)]
    for total in range(1, max(totals) + 1):
        updated = [0.0] * (vertices + 1)
        for odd in range((total - 1) % 2, min(vertices, total - 1) + 1, 2):
            if odd < vertices:
                updated[odd + 1] += probabilities[odd] * up[odd]
            if odd > 0:
                updated[odd - 1] += probabilities[odd] * down[odd]
        probabilities = updated
        if total in totals:
            yield total, probabilities


def main():
    vertices = 1600
    density, window_scale = critical_parameters()
    totals = {
        floor(density * vertices + x * sqrt(vertices)): x
        for x in (-1, 0, 1)
    }
    print(f"n={vertices}; critical density={density:.10f}; scale={window_scale:.10f}")
    for total, probabilities in odd_occupancy_distributions(vertices, totals):
        assert abs(sum(probabilities) - 1) < 1e-12
        border = total - 2 * vertices
        strict = sum(probabilities[border + 1:])
        tie = probabilities[border]
        x = totals[total]
        limit = NormalDist().cdf(-x / window_scale)
        print(f"x={x:+d}, t={total}, P(K<n)={strict:.7f}, P(K=n)={tie:.7f}, limit={limit:.7f}")
        assert abs(strict - limit) < 0.01


if __name__ == "__main__":
    main()
