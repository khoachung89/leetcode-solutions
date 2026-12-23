# 335. Self Crossing

**Difficulty:** Hard · **Tags:** Array, Math, Geometry · [Problem on LeetCode](https://leetcode.com/problems/self-crossing/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Starting at the origin, you walk `distance[0]` north, then `distance[1]` west, `distance[2]` south, `distance[3]` east, and so on, turning counter-clockwise after each move. Decide whether the path ever touches or crosses itself.

## Idea

Checking every pair of segments is O(n²). The geometry is much more constrained: because every turn is a left turn, segment `i` can only hit one of three earlier segments, `i-3`, `i-4` or `i-5`. (Any older segment is shielded by these.) So it is enough to test three local patterns at each step:

1. **Hits `i-3`:** `d[i] >= d[i-2]` and `d[i-1] <= d[i-3]`. The path closes a small box, like `[2,1,1,2]`.
2. **Meets `i-4`:** `d[i-1] == d[i-3]` and `d[i] + d[i-4] >= d[i-2]`. Since segments `i-1` and `i-3` have equal length, segment `i` runs along the same line as segment `i-4` and is long enough to reach it, like `[1,1,2,1,1]`.
3. **Hits `i-5`:** the path spiralled outward, then turned in: `d[i-2] >= d[i-4]`, `d[i] + d[i-4] >= d[i-2]`, `d[i-1] <= d[i-3]` and `d[i-1] + d[i-5] >= d[i-3]`, like `[1,1,2,2,1,1]`.

If none fires at any step, the path never crosses. Sums of two lengths can pass the 32-bit limit, so C# uses `long`.

## Steps

1. For `i` from 3 to `n - 1`, return true if pattern 1 holds, or (`i >= 4`) pattern 2, or (`i >= 5`) pattern 3.
2. Return false.

## Complexity

- **Time:** O(n).
- **Space:** O(1) (C# copies the input to `long`, O(n)).
