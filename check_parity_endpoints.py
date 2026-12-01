"""Exact conditional residue counts on doubled-edge cycles at both parity endpoints."""

from collections import defaultdict
from fractions import Fraction
from math import comb, factorial, prod


def residue_counts(vertices, parity):
    counts = {(0, 0): 1}
    for vertex in range(vertices):
        next_counts = defaultdict(int)
        for (used_pairs, residue), count in counts.items():
            placed = 2 * used_pairs + parity * vertex
            for pairs in range(vertices - used_pairs + 1):
                height = 2 * pairs + parity
                key = (used_pairs + pairs, (residue + vertex * pairs) % vertices)
                next_counts[key] += count * comb(placed + height, height)
        counts = next_counts

    return tuple(counts.get((vertices, residue), 0) for residue in range(vertices))


def brute_force_counts(vertices, parity):
    def compositions(total, slots):
        if slots == 1:
            yield (total,)
            return
        for first in range(total + 1):
            for tail in compositions(total - first, slots - 1):
                yield (first,) + tail

    counts = [0] * vertices
    grains = (2 + parity) * vertices
    for pairs in compositions(vertices, vertices):
        residue = sum(vertex * count for vertex, count in enumerate(pairs)) % vertices
        multiplicity = factorial(grains) // prod(factorial(2 * count + parity) for count in pairs)
        counts[residue] += multiplicity
    return tuple(counts)


def main():
    for vertices in range(3, 31):
        target = (vertices * (vertices - 1) // 2) % vertices
        for parity in (0, 1):
            counts = residue_counts(vertices, parity)
            if vertices <= 8:
                assert counts == brute_force_counts(vertices, parity)
            assert counts[target] > max(count for index, count in enumerate(counts) if index != target)
            assert vertices * counts[target] > sum(counts)
            if vertices == 4:
                print(f"n=4, t={(2 + parity) * vertices}: {counts}, P={Fraction(counts[target], sum(counts))}")
    print("Checked 56 settings (n=3..30, both endpoints), including 12 brute-force comparisons.")


if __name__ == "__main__":
    main()
