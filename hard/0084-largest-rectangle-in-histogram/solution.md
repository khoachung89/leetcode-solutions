# 84. Largest Rectangle in Histogram

**Difficulty:** Hard · **Tags:** Array, Stack, Monotonic Stack, Range Minimum/Maximum Query · [Problem on LeetCode](https://leetcode.com/problems/largest-rectangle-in-histogram/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array gives the heights of adjacent bars, each of width 1. Find the area of the largest axis-aligned rectangle that fits entirely inside the bars.

## Idea

Any largest rectangle is as tall as its shortest bar. So for each bar `i`, consider the widest rectangle whose height is exactly `heights[i]`: it stretches left and right until it meets a bar **shorter** than `heights[i]`. Its area is `heights[i] * (right - left - 1)`, where `left` and `right` are the indices of the nearest shorter bars on each side. The answer is the maximum over all bars. Checking each bar by scanning is O(n²).

A **monotonic stack** finds both shorter neighbours in one pass. Keep indices on the stack with increasing heights. When bar `i` is not taller than the bar on top of the stack, that top bar has found its right boundary (`i`); its left boundary is the index just below it on the stack, since everything between was popped earlier for being taller. Pop it and compute its area. A final imaginary bar of height 0 at index `n` pops everything left at the end.

```
heights  2  1  5  6  2  3
index    0  1  2  3  4  5

at i=4 (h=2): pop 6 -> width between 2 and 4 = 1, area 6
              pop 5 -> width between 1 and 4 = 2, area 10   <- best
```

With equal heights, popping on `>=` is still correct: the bar popped early gets a short width, but the last bar of that height reaches the full width.

## Steps

1. `stack = []`, `best = 0`.
2. For `i` from 0 to `n` (with `h = 0` at `i = n`):
   - While the stack is not empty and `heights[top] >= h`: pop `top`, `left = new top` (or `-1`), `best = max(best, heights[top] * (i - left - 1))`.
   - Push `i`.
3. Return `best`.

## Complexity

- **Time:** O(n): each index is pushed and popped once.
- **Space:** O(n) for the stack.
