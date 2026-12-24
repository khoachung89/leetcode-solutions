# 3700. Number of ZigZag Arrays II

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/number-of-zigzag-arrays-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The same count as part I (arrays of length `n` over `[l, r]` whose steps alternate strictly up and down), but now `n` can be about a billion while the value range is small (at most 75 values). Return it modulo `10^9 + 7`.

## Idea

Part I reduced one length step to a linear map on the vector `up` of size `m = r - l + 1`, using the mirror symmetry `down[v] = up[m - 1 - v]`:

`up'[v] = sum of up[w] for w >= m - v`.

A linear map is a matrix: `M[v][w] = 1` when `v + w >= m`, else 0. The vector after `n - 2` steps is `M^(n-2) · up₂` with `up₂[v] = v`, and fast exponentiation (square the matrix, apply it to the vector on each set bit of the exponent) needs only O(log n) matrix products. The answer is `2 * sum` of the final vector.

## Steps

1. Build `M` (m x m) and `vec[v] = v`.
2. With `e = n - 2`: while `e > 0`, if `e` is odd set `vec = M · vec`; halve `e`; square `M` if more bits remain.
3. Return `2 * sum(vec) mod 10^9 + 7`.

JavaScript multiplies modulo `10^9 + 7` by splitting one factor into 16-bit halves, since a full product would pass 2^53.

## Complexity

- **Time:** O(m^3 log n).
- **Space:** O(m^2).
