# 2200. Find All K-Distant Indices in an Array

**Difficulty:** Easy · **Tags:** Array, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/find-all-k-distant-indices-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return, in increasing order, every index that lies at distance at most `k` from some position holding the value `key`.

## Idea

Each occurrence `j` of `key` covers the window `[j - k, j + k]` (clipped to the array). The answer is the union of these windows. Because the occurrences are visited left to right, their windows start in increasing order too, so a single pointer `next` (the first index not yet reported) is enough to merge them: emit from `max(next, j - k)` to `min(n - 1, j + k)` and move `next` past the window. Every index is emitted at most once, already in sorted order.

## Steps

1. Set `next = 0`.
2. For each `j` with `nums[j] == key`: append every index from `max(next, j - k)` to `min(n - 1, j + k)`, then set `next` to one past that end.
3. Return the list.

## Complexity

- **Time:** O(n): the scan is linear and each index is appended at most once.
- **Space:** O(1) besides the output.
