# 2481. Minimum Cuts to Divide a Circle

**Difficulty:** Easy · **Tags:** Math, Geometry · [Problem on LeetCode](https://leetcode.com/problems/minimum-cuts-to-divide-a-circle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Find the fewest straight cuts (each either a full diameter or a single radius) that split a circle into `n` equal slices.

## Idea
Equal slices mean `n` evenly spaced radii from the centre. A diameter draws two opposite radii in one cut, but opposite radii both belong to the layout only when `n` is even. So:
- `n == 1`: nothing to cut, 0.
- `n` even: pair the radii into `n / 2` diameters.
- `n` odd (and above 1): no two radii are opposite, so each needs its own cut, `n`.

## Steps
1. Return 0 if `n == 1`.
2. Return `n / 2` if `n` is even, otherwise `n`.

## Complexity
- **Time:** O(1).
- **Space:** O(1).
