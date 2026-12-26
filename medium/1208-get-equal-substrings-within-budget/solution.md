# 1208. Get Equal Substrings Within Budget

**Difficulty:** Medium · **Tags:** String, Binary Search, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/get-equal-substrings-within-budget/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two strings of equal length; turning `s[i]` into `t[i]` costs the distance between their character codes. Find the longest stretch of positions that can all be converted with a total cost within a budget.

## Idea

Only the per-position costs `|s[i] - t[i]|` matter, so the question becomes: the longest subarray of non-negative numbers whose sum is at most `maxCost`. Because all costs are non-negative, growing a window never lowers its sum and shrinking never raises it, which is exactly when a sliding window works.

## Steps

1. Keep `left`, the window cost `cost`, and the best length.
2. For each `right`, add its cost.
3. While `cost > maxCost`, remove `left`'s cost and move `left` right.
4. Update the best with `right - left + 1`.

## Complexity

- **Time:** O(n): each index enters and leaves the window once.
- **Space:** O(1).
