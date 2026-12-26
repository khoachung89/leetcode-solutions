# 3560. Find Minimum Log Transportation Cost

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/find-minimum-log-transportation-cost/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two logs of lengths `n` and `m` must ride on three trucks, each carrying one piece of length at most `k`. Cutting a piece into lengths `a` and `b` costs `a · b`. Return the cheapest total cost.

## Idea

Both logs are at most `2k` long. If both were longer than `k`, each would need two pieces, four in total, which cannot fit on three trucks, so at most one log is too long and it needs exactly one cut. For `a + b = x` fixed with both parts at most `k`, the product `a · b` is smallest when the parts are as unequal as possible, i.e. `k` and `x - k`.

## Steps

1. If `n > k`, return `k · (n - k)`.
2. Else if `m > k`, return `k · (m - k)`.
3. Otherwise return 0.

## Complexity

- **Time:** O(1).
- **Space:** O(1).

The cost can reach 2.5 · 10^9, so C# returns `long`.
