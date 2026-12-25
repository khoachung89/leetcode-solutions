# 3899. Angles of a Triangle

**Difficulty:** Medium · **Tags:** Array, Math, Geometry · [Problem on LeetCode](https://leetcode.com/problems/angles-of-a-triangle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given three side lengths, decide whether they form a triangle with non-zero area. If they do, return its three angles in degrees in non-decreasing order; otherwise return an empty list. Answers are checked with a small tolerance.

## Idea

Sort the sides `a <= b <= c`. They form a proper triangle exactly when `a + b > c` (equality gives a flat, zero-area "triangle"). The law of cosines gives each angle from the sides: the angle opposite side `x` is `acos((y² + z² - x²) / (2yz))`. Larger sides face larger angles, so computing the angles opposite `a`, `b`, `c` in that order already gives them sorted. Clamping the cosine to `[-1, 1]` guards against rounding.

## Steps

1. Sort the sides; return `[]` if `a + b <= c`.
2. Compute the angle opposite each side with the law of cosines and convert radians to degrees.
3. Return the three angles in the order `a`, `b`, `c`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
