# 3648. Minimum Sensors to Cover Grid

**Difficulty:** Medium · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/minimum-sensors-to-cover-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the fewest sensors needed to cover an `n x m` grid when each sensor covers every cell within Chebyshev distance `k` of it.

## Idea

A sensor covers a `(2k+1) x (2k+1)` square. Rows and columns are independent: along the rows we need `ceil(n / (2k+1))` bands and along the columns `ceil(m / (2k+1))`, and a sensor in every band pair is both necessary and enough. Multiply the two ceilings.

## Steps

1. Let `side = 2k + 1`.
2. Return `ceil(n / side) * ceil(m / side)`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
