# 3159. Find Occurrences of an Element in an Array

**Difficulty:** Medium · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/find-occurrences-of-an-element-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each query `q`, return the index where `x` appears for the `q`-th time in `nums`, or `-1` if `x` appears fewer than `q` times.

## Idea

Scanning the array for each query is O(n) per query. Instead, scan once and record every index holding `x` in order. The `q`-th occurrence is then simply `positions[q - 1]`.

## Steps

1. Build `positions` = indexes `i` with `nums[i] == x`, in increasing order.
2. For each query `q`, answer `positions[q - 1]` if `q <= len(positions)`, else `-1`.

## Complexity

- **Time:** O(n + q).
- **Space:** O(n) for the positions list.
