# 2016. Maximum Difference Between Increasing Elements

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/maximum-difference-between-increasing-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick two positions `i < j` with `nums[i] < nums[j]` so that `nums[j] - nums[i]` is as large as possible, and return that gap. If no such pair exists, return `-1`.

## Idea

For a fixed right end `j`, the best left partner is simply the smallest value seen before `j`. So one pass that remembers the running minimum gives every candidate gap in constant time. This is the same pattern as the classic one-transaction stock problem, except that a gap of zero does not count: the values must be strictly increasing.

## Steps

1. Set `best = -1` and `lowest = nums[0]`.
2. For each later value `x`: if `x > lowest`, update `best` with `x - lowest`; otherwise `x` becomes the new `lowest`.
3. Return `best`.

Because equal values go to the `else` branch, a zero difference is never recorded, which is exactly the strict `<` the problem asks for.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
