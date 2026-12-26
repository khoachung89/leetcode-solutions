# 845. Longest Mountain in Array

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Dynamic Programming, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/longest-mountain-in-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A mountain is a contiguous piece of the array, at least three long, that strictly rises to a single peak and then strictly falls. Return the length of the longest mountain, or 0 if there is none.

## Idea

Every mountain starts at a "left foot" and is made of one maximal strictly rising run followed by one maximal strictly falling run. Two mountains can share only a foot (the bottom of one descent is the start of the next climb), so we can walk the array once: from a left foot, climb as far as possible, then descend as far as possible; if both runs were non-empty we found a mountain. The next search starts at the point where we stopped, so no element is scanned more than a couple of times.

## Steps

1. Set `base = 0`, `best = 0`.
2. From `end = base`, if the next value is larger, climb while values strictly rise.
3. Then, if the next value is smaller, descend while values strictly fall, and record `end - base + 1`.
4. Set `base` to `end` (or `base + 1` if nothing moved, e.g. on a flat step) and repeat until the end.

## Complexity

- **Time:** O(n), `base` only moves forward and each climb or descent starts where the last one stopped.
- **Space:** O(1).
