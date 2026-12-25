# 3096. Minimum Levels to Gain More Points

**Difficulty:** Medium · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-levels-to-gain-more-points/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Levels are played in order. A level marked 1 earns a point, a level marked 0 loses one. Alice plays some first part, Bob the remaining part, and each must play at least one level. Find the shortest first part that gives Alice strictly more points than Bob, or `-1`.

## Idea

Turn each level into `+1` or `-1` and compute the total `T`. If Alice's prefix scores `A`, Bob scores `T - A`. So walk the prefixes of length 1 to `n - 1`, keeping a running `A`, and return the first length where `A > T - A`.

## Steps

1. `T` = sum of `+1` / `-1` over all levels.
2. For `i = 1 .. n - 1`, add level `i - 1` to `A`; if `A > T - A`, return `i`.
3. Return `-1`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
