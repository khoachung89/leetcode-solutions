# 915. Partition Array into Disjoint Intervals

**Difficulty:** Medium · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/partition-array-into-disjoint-intervals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut the array into a non-empty prefix and a non-empty suffix so that every value in the prefix is at most every value in the suffix, and return the shortest possible prefix length. A valid cut is guaranteed.

## Idea

A cut after index `i` works exactly when `max(prefix) <= min(suffix)`. Instead of precomputing suffix minimums, grow the left part lazily: keep the maximum of the current left part. Whenever we meet a value smaller than that maximum, the value cannot sit on the right, so the left part must stretch to include it, and its new maximum becomes the maximum of everything seen so far.

## Steps

1. `leftMax = seenMax = nums[0]`, `length = 1`.
2. For each later index `i` with value `x`, update `seenMax = max(seenMax, x)`.
3. If `x < leftMax`, set `length = i + 1` and `leftMax = seenMax`.
4. Return `length`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
