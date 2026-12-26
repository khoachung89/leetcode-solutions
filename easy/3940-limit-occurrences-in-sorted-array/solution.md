# 3940. Limit Occurrences in Sorted Array

**Difficulty:** Easy · **Tags:** Array, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/limit-occurrences-in-sorted-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Given a sorted array, keep every value at most `k` times (exactly `k` times if it had more), in the original order, and return the shortened array.

## Idea
Walk the array with a read pointer and a write pointer `w` that marks the end of the kept part. Because the array is sorted, equal values are adjacent, so the value `x` already has `k` kept copies exactly when the item `k` places back in the kept part, `nums[w - k]`, equals `x`. Keep `x` otherwise. This is the generalisation of LeetCode 80 (where `k = 2`) and works in place with O(1) extra space.

## Steps
1. `w = 0`.
2. For each `x`: if `w < k` or `nums[w - k] != x`, write `nums[w] = x` and increase `w`.
3. Return the first `w` items.

## Complexity
- **Time:** O(n).
- **Space:** O(1) besides the returned array.
