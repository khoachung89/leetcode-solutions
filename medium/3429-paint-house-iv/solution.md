# 3429. Paint House IV

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/paint-house-iv/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An even number of houses stand in a row and each can be painted one of three colours, at a cost that depends on the house and the colour. Neighbouring houses must differ, and so must every pair of houses at the same distance from the two ends. Find the minimum total cost.

## Idea

The mirror rule ties house `i` to house `n - 1 - i`, so process the houses in mirrored pairs, from the outside in. A pair's state is `(colour of house i, colour of house n - 1 - i)`, only 9 states (6 valid ones, since the two must differ).

Moving from pair `i - 1` to pair `i`:

- house `i` must differ from house `i - 1` (left side neighbours),
- house `n - 1 - i` must differ from house `n - i` (right side neighbours),
- the two houses of the pair must differ (mirror rule).

The last pair, `n/2 - 1` and `n/2`, are also neighbours of each other, but the mirror rule already forces them to differ. So the DP over pairs captures every constraint.

## Steps

1. `dp[a][b] = 0` before any pair.
2. For each pair `i` in `0..n/2-1`: for each `a != b`, `ndp[a][b] = cost[i][a] + cost[n-1-i][b] + min dp[pa][pb]` over `pa != a`, `pb != b` (no previous state for the first pair).
3. Return the minimum over the final states.

## Complexity

- **Time:** O(n * 81), i.e. O(n).
- **Space:** O(1).

Totals reach about `10^10`, so C# uses `long`.
