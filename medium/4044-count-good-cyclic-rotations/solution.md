# 4044. Count Good Cyclic Rotations

**Difficulty:** Medium · **Tags:** Array, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-good-cyclic-rotations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
For an even-length array, count rotations whose first half sums to strictly more than its second half.

## Idea
The second half's sum is `total - first`, so the condition is `2 · first > total`. The first half of the rotation starting at `r` is a window of length `n / 2` starting at `r` on the circular array; slide it one step at a time.

## Steps
1. `total` = sum of all values, `window` = sum of the first `n / 2`.
2. For each `r`: count it if `2 · window > total`, then move the window: add `nums[(r + n/2) % n]`, remove `nums[r]`.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
