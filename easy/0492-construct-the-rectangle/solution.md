# 492. Construct the Rectangle

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/construct-the-rectangle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an area, return `[L, W]` with `L * W` equal to the area, `L >= W`, and the two sides as close to each other as possible.

## Idea

`W <= L` means `W <= sqrt(area)`. The closest pair is the one with the largest such `W` that divides the area. So start at `floor(sqrt(area))` and step down until a divisor is found; `W = 1` always works.

## Steps

1. `w = floor(sqrt(area))`.
2. While `area % w != 0`, decrease `w`.
3. Return `[area / w, w]`.

## Complexity

- **Time:** O(sqrt(area)) in the worst case (a prime area).
- **Space:** O(1).
