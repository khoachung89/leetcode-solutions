# 3621. Number of Integers With Popcount-Depth Equal to K I

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming, Bit Manipulation, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly replacing a number by its count of set bits eventually reaches 1; the number of replacements is its depth. Count the integers from 1 to `n` (up to about 10^15) whose depth is exactly `k`.

## Idea

After one step every number becomes its popcount, which is at most about 50. So the depth of `x` is `1 + depth(popcount(x))` for `x > 1`, and the depth of every possible popcount can be precomputed by brute force.

The question then becomes: for each `c` with `depth(c) = k - 1`, how many `x <= n` have exactly `c` set bits? That is classic bit-by-bit counting: walk the bits of `n` from the top; at each 1 bit, putting a 0 there instead leaves the lower bits free, giving `C(rest, c - onesSoFar)` numbers; finally `n` itself counts if it has `c` ones.

Two special cases: `k = 0` is only `x = 1`; and for `k = 1` the count with `c = 1` includes `x = 1`, whose own depth is 0, so subtract it.

## Steps

1. If `k == 0`, return 1.
2. Precompute `depth[c]` for `c` up to 64.
3. For every `c` from 1 to the bit length of `n` with `depth[c] == k - 1`, add the number of `x` in `[1, n]` with exactly `c` set bits (binomial counting along the bits of `n`).
4. If `k == 1`, subtract 1 for `x = 1`.

## Complexity

- **Time:** O(log^2 n): up to 50 values of `c`, each a 50-bit walk.
- **Space:** O(1) besides the small binomial table.
