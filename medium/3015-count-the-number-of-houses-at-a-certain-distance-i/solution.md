# 3015. Count the Number of Houses at a Certain Distance I

**Difficulty:** Medium · **Tags:** Breadth-First Search, Graph Theory, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Houses `1..n` stand on a line with streets between neighbours, plus one extra street between `x` and `y`. For each `d` from 1 to `n`, count the ordered pairs of houses whose shortest distance is exactly `d`.

## Idea

With a single extra edge, a shortest path between `i < j` either stays on the line (`j - i`) or uses the extra street once, entering from the `x` end or the `y` end:

`dist(i, j) = min(j - i, |i - x| + 1 + |j - y|, |i - y| + 1 + |j - x|)`.

Using the extra street twice is never shorter. With `n ≤ 100`, enumerating all pairs is cheap; each unordered pair contributes two ordered pairs. If `x == y` the extra street is useless and the formula still returns `j - i`.

## Steps

1. For every pair `i < j` compute `dist(i, j)` with the formula.
2. Add 2 to `res[dist - 1]`.
3. Return `res`.

## Complexity

- **Time:** O(n²).
- **Space:** O(n) for the result.
