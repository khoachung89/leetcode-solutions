# 593. Valid Square

**Difficulty:** Medium · **Tags:** Math, Geometry · [Problem on LeetCode](https://leetcode.com/problems/valid-square/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given four points with integer coordinates in no particular order, decide whether they are the corners of a square with positive area (it may be tilted).

## Idea

The input order is arbitrary, so do not try to guess which points are neighbours. Look instead at all six distances between pairs: for a square, four of them are the side `s` and two are the diagonal, with `diagonal² = 2·s²`. Conversely, four equal positive smallest distances plus two equal largest ones equal to twice the side (in squared terms) force a square. Using squared distances keeps everything in integers, with no square roots or rounding.

## Steps

1. Compute the squared distance for each of the 6 pairs of points and sort them.
2. Return true when `d[0] > 0`, `d[0] = d[1] = d[2] = d[3]`, `d[4] = d[5]` and `d[4] = 2·d[0]`.

`d[0] > 0` rules out repeated points (a square of zero area).

## Complexity

- **Time:** O(1), six distances.
- **Space:** O(1).
