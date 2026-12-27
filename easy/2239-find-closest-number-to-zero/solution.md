# 2239. Find Closest Number to Zero

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/find-closest-number-to-zero/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the element of an integer array whose distance from zero is smallest. If a negative and a positive value are equally close, return the positive one.

## Idea

This is a plain minimum search with a two-part ordering: first by absolute value, then, among equal absolute values, prefer the larger number. One pass with a running "best" is enough.

## Steps

1. Start with `best = nums[0]`.
2. For each `x`, replace `best` when `|x| < |best|`, or when `|x| == |best|` and `x > best`.
3. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
