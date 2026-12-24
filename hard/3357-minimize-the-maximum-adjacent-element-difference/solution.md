# 3357. Minimize the Maximum Adjacent Element Difference

**Difficulty:** Hard · **Tags:** Array, Binary Search, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimize-the-maximum-adjacent-element-difference/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Some entries are missing (`-1`). You choose one pair of positive integers `(x, y)` and fill each missing entry with either `x` or `y`. Make the largest absolute difference between neighbours as small as possible and return it.

## Idea

Binary search the answer `d`. Gaps between two known neighbours are fixed and give a lower bound. Every known value next to a missing entry must end up within `d` of `x` or of `y`; with `m` the smallest and `M` the largest such value, it is never worse to take `x = m + d` and `y = M - d` (moving the smaller fill value up to `m + d` and the larger down to `M - d` keeps every value it served within reach and brings the two closer). With the pair fixed, each run of `-1` is checked on its own:

- a run touching the array's edge needs its one known neighbour within `d` of `x` or `y`;
- a run of length 1 between `a` and `b` needs one value within `d` of both;
- a longer run may use one value next to `a` and the other next to `b`, if those two values are within `d` of each other.

Feasibility is monotone in `d`, so the binary search over `[fixed gap, M - m]` finds the minimum.

## Steps

1. One scan: the largest gap between two known neighbours, and `m`, `M` over known values next to a `-1`. If there is none, return the gap.
2. Record every run of `-1` with its left and right known values (or none) and its length.
3. Binary search `d`; `feasible(d)` sets `x = m + d`, `y = M - d` and checks every run as above.

## Complexity

- **Time:** O(n log V), V the value range.
- **Space:** O(n) for the runs.
