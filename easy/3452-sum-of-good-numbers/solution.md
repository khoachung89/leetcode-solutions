# 3452. Sum of Good Numbers

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/sum-of-good-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An element counts as good when it is strictly larger than the elements `k` places to its left and `k` places to its right (a missing neighbour does not block it). Return the sum of the good elements.

## Idea

Each element needs just two lookups, so check them directly.

## Steps

1. For each index `i`, test `i - k < 0 or nums[i] > nums[i - k]` and `i + k >= n or nums[i] > nums[i + k]`.
2. Add `nums[i]` when both hold.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
