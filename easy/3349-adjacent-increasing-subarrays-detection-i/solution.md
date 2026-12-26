# 3349. Adjacent Increasing Subarrays Detection I

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/adjacent-increasing-subarrays-detection-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether the array contains two back-to-back subarrays, each of length `k`, that are both strictly increasing.

## Idea

Split the array into maximal strictly increasing runs. Two adjacent good subarrays either both sit inside one run (that run has length at least `2k`) or straddle the border between two consecutive runs (the earlier run ends with one, the later run starts with the other, so both runs need length at least `k`). Tracking the previous and current run lengths in one pass covers both cases.

## Steps

1. Keep `prev` (length of the previous run) and `cur` (length of the current run).
2. At each element, extend `cur` if it is larger than the element before; otherwise `prev = cur`, `cur = 1`.
3. Return true as soon as `cur >= 2k` or `min(prev, cur) >= k`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
