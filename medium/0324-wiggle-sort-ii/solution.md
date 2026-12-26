# 324. Wiggle Sort II

**Difficulty:** Medium · **Tags:** Array, Divide and Conquer, Greedy, Sorting, Quickselect · [Problem on LeetCode](https://leetcode.com/problems/wiggle-sort-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rearrange an array in place so that it strictly zigzags: `nums[0] < nums[1] > nums[2] < nums[3] ...`. A valid arrangement is guaranteed to exist; any valid one is accepted.

## Idea

Sort a copy and split it into a smaller half (the first `ceil(n/2)` values) and a larger half. Put the smaller half on the even indices (valleys) and the larger half on the odd indices (peaks). Every peak is then at least every valley, but equal values around the median could still meet: with `[4,5,5,6]` the plain order gives `4 5 5 6`, which is not strict.

Fill both halves **in reverse** order. The values equal to the median sit at the end of the small half and at the start of the large half; reversing sends the small-half copies to the *front* of the valleys and the large-half copies to the *back* of the peaks, so they never become neighbours (whenever an answer exists).

The follow-up asks for O(n) time and O(1) space; that version finds the median with quickselect and does a three-way partition through a "virtual index" mapping. The sort-based version here is simpler and runs in O(n log n).

## Steps

1. `s = sorted(nums)`, `half = (n + 1) // 2`.
2. Fill `nums[0], nums[2], nums[4], ...` with `s[half-1], s[half-2], ..., s[0]`.
3. Fill `nums[1], nums[3], ...` with `s[n-1], s[n-2], ..., s[half]`.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy.
