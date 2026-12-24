# 3288. Length of the Longest Increasing Path

**Difficulty:** Hard · **Tags:** Array, Binary Search, Sorting, Longest Increasing Subsequence · [Problem on LeetCode](https://leetcode.com/problems/length-of-the-longest-increasing-path/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Points on the plane are all different. A path is a list of points in which both coordinates strictly grow from one point to the next. Find the longest such path that passes through the point at index `k`.

## Idea

Any path through point `P = (xk, yk)` splits into a part before `P`, where every point is strictly below and to the left of `P`, and a part after it, strictly above and to the right. The two parts are independent, so the answer is `1 + longest chain among the lower-left points + longest chain among the upper-right points`. A longest chain with both coordinates increasing is a longest increasing subsequence: sort by `x` ascending and, for equal `x`, by `y` descending (so two points with the same `x` can never both be taken), then run the O(n log n) LIS with binary search on `y`.

## Steps

1. Read `xk, yk` from `coordinates[k]`.
2. Collect the points with `x < xk` and `y < yk`, and those with `x > xk` and `y > yk`.
3. For each group, sort by `(x asc, y desc)` and compute the strict LIS on `y` with a `tails` array and binary search (lower bound).
4. Return the two lengths plus 1.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n).
