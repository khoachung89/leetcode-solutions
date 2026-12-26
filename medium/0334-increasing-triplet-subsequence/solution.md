# 334. Increasing Triplet Subsequence

**Difficulty:** Medium · **Tags:** Array, Greedy, Longest Increasing Subsequence · [Problem on LeetCode](https://leetcode.com/problems/increasing-triplet-subsequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether an array has three indices `i < j < k` with `nums[i] < nums[j] < nums[k]`, in O(n) time and O(1) space.

## Idea

Keep two values:

- `first`: the smallest value seen so far;
- `second`: the smallest value seen so far that has some smaller value before it (the smallest possible middle of a pair).

For each `x`: if `x <= first` it becomes the new `first`; else if `x <= second` it becomes the new `second`; else `x` is larger than `second`, which has a smaller value before it, so a triplet exists.

Updating `first` to a later, smaller value does not break `second`: `second` still had *some* earlier smaller value when it was set, and that is all we need. This is the length-3 case of the patience-sorting LIS method.

## Steps

1. `first = second = +infinity`.
2. For each `x`: `x <= first` sets `first`; else `x <= second` sets `second`; else return true.
3. Return false.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
