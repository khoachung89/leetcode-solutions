# 3980. Minimum Operations to Transform Binary String

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-transform-binary-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two operations act on a binary string: turn a single `0` into `1`, or turn two neighbouring `1`s into `0`s. Find the fewest operations that turn `s1` into `s2`, or -1 if it cannot be done.

## Idea

Count instead of simulating. Let `P` be the number of pair clears. Every operation changes the number of ones: a set adds one, a clear removes two. So `sets - 2P = ones(s2) - ones(s1)`, and the total is `sets + P = 3P + ones(s2) - ones(s1)`. Minimising the total means minimising `P`.

Which clears are unavoidable? A position with `1` in `s1` and `0` in `s2` can lose its `1` only through a clear, so every such "bad" position must be covered by at least one clear `(j, j + 1)`. Conversely any set of clears covering the bad positions can be carried out: before each clear, set its two cells to `1` if needed; at the end, set the cells that must be `1`. The count of sets this uses matches the formula exactly.

So `P` is the minimum number of length-2 windows covering all bad positions. Greedy works: at the leftmost uncovered bad position `i`, place the window `(i, i + 1)` (or `(n - 2, n - 1)` if `i` is last), which covers as far right as possible. With `n = 1` a bad position cannot be covered, so the answer is -1.

## Steps

1. Count ones in both strings.
2. Scan left to right; at a bad position, add one clear and skip two positions. If `n == 1`, return -1.
3. Return `3 · P + ones(s2) - ones(s1)`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
