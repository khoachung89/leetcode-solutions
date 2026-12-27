# 2078. Two Furthest Houses With Different Colors

**Difficulty:** Easy · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/two-furthest-houses-with-different-colors/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Houses stand in a row, each painted some colour, and at least two colours appear. Return the largest index distance between two houses whose colours differ.

## Idea

Take an optimal pair `(i, j)` with `i < j`, so `colors[i] != colors[j]`. If `colors[0] != colors[j]`, the pair `(0, j)` is at least as far. Otherwise `colors[0] == colors[j] != colors[i]`; then either `colors[n - 1] != colors[i]`, and `(i, n - 1)` is at least as far, or `colors[n - 1] == colors[i] != colors[0]`, and `(0, n - 1)` is the widest pair possible. So some optimal pair always uses house `0` or house `n - 1`, and it is enough to pair every house with both ends.

## Steps

1. For each index `i`, if its colour differs from the last house, candidate `n - 1 - i`.
2. If its colour differs from the first house, candidate `i`.
3. Return the largest candidate.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
