# 2640. Find the Score of All Prefixes of an Array

**Difficulty:** Medium · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/find-the-score-of-all-prefixes-of-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each element is "converted" by adding to it the largest value seen up to and including its position. The score of a prefix is the sum of its converted elements; return the score of every prefix.

## Idea

The converted value of an element depends only on the maximum of the prefix ending there, which a single running maximum tracks. And the score of prefix `i` is the score of prefix `i - 1` plus one new converted value, so a running sum gives every answer in one pass.

## Steps

1. Keep `best` (prefix maximum) and `total` (running score), both starting at 0.
2. For each `x`: `best = max(best, x)`, then `total += x + best`, and record `total`.
3. Return the recorded totals.

The totals can reach about 2 · 10^14, so use 64-bit integers (`long` in C#; a JavaScript number is still exact).

## Complexity

- **Time:** O(n).
- **Space:** O(1) besides the output.
