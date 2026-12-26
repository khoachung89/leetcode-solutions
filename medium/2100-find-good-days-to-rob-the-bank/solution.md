# 2100. Find Good Days to Rob the Bank

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/find-good-days-to-rob-the-bank/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given the number of guards on each day and a value `time`, find every day `i` such that the guard counts never go up over the `time` days leading into `i` and never go down over the `time` days after it (both windows must fit in the array). Return the days in any order.

## Idea

Checking each day's two windows directly costs O(n · time). Instead, precompute run lengths:

- `down[i]`: how many consecutive steps ending at `i` are non-increasing (`down[i] = down[i-1] + 1` when `security[i] <= security[i-1]`, else 0);
- `up[i]`: how many consecutive steps starting at `i` are non-decreasing, filled from the right.

Day `i` is good exactly when `down[i] >= time` and `up[i] >= time`. A run length of at least `time` also guarantees the window fits inside the array.

## Steps

1. Fill `down` left to right and `up` right to left.
2. Collect every `i` with `down[i] >= time` and `up[i] >= time`.

## Complexity

- **Time:** O(n), three linear passes.
- **Space:** O(n) for the two arrays.
