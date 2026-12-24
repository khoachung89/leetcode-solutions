# 3426. Manhattan Distances of All Arrangements of Pieces

**Difficulty:** Hard · **Tags:** Math, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/manhattan-distances-of-all-arrangements-of-pieces/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Place `k` identical pieces on distinct cells of an `m x n` grid in every possible way. For each placement add up the Manhattan distances of all pairs of pieces, and return the grand total modulo `10^9 + 7`.

## Idea

Swap the order of summation: instead of summing over placements and then over pairs, sum over pairs of cells and count the placements that use both cells. A fixed pair of cells is part of exactly `C(mn - 2, k - 2)` placements (the remaining `k - 2` pieces go anywhere else). So

`answer = C(mn - 2, k - 2) * (sum of distances over all unordered pairs of cells)`.

The pair sum splits into rows and columns. Two rows `d` apart come in `m - d` pairs, and each gives `n * n` cell pairs contributing `d` each; columns work the same way:

`pairSum = n^2 * sum_{d=1}^{m-1} d (m - d) + m^2 * sum_{d=1}^{n-1} d (n - d)`.

Since `mn <= 10^5`, both loops and a factorial table are cheap. The binomial uses Fermat inverses.

## Steps

1. Compute `pairSum` with the two loops (modulo `10^9 + 7`).
2. Build factorials up to `mn - 2` and compute `C(mn - 2, k - 2)` with a modular inverse.
3. Return `pairSum * C mod 10^9 + 7`.

## Complexity

- **Time:** O(mn) for the factorials (plus O(m + n) for the pair sum).
- **Space:** O(mn).

JavaScript and TypeScript multiply residues through a split product, since `a * b` can exceed 2^53.
