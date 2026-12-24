# 1671. Minimum Number of Removals to Make Mountain Array

**Difficulty:** Hard · **Tags:** Array, Binary Search, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-removals-to-make-mountain-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Delete as few elements as possible so that what is left rises strictly to a single peak and then falls strictly, with at least one element on each side of the peak. Return how many deletions that takes.

## Idea

Removing the fewest elements is the same as keeping the longest mountain subsequence. Fix the peak at index `i`: the best mountain through it is the longest strictly increasing subsequence ending at `i` glued to the longest strictly decreasing subsequence starting at `i` (the peak counted once). Both sides are independent, because everything on the left is below `nums[i]` and everything on the right too.

So compute, for every index, `up[i]` = LIS ending at `i` and `down[i]` = longest decreasing subsequence starting at `i` (an LIS on the reversed array). The patience-sorting form of LIS with binary search gives each `up[i]` directly: the insertion position of `nums[i]` in the `tails` array plus one.

A peak is only valid when both `up[i] > 1` and `down[i] > 1`; otherwise one side of the mountain is empty.

## Steps

1. `up = lisEndingAt(nums)`, using `tails` and a lower-bound binary search (strict increase).
2. `down = reverse(lisEndingAt(reverse(nums)))`.
3. For every inner index with `up[i] > 1` and `down[i] > 1`, track `best = max(up[i] + down[i] - 1)`.
4. Return `n - best`.

## Complexity

- **Time:** O(n log n): two LIS passes with binary search, then one linear scan.
- **Space:** O(n) for the two length arrays.
