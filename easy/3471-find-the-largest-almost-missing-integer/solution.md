# 3471. Find the Largest Almost Missing Integer

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/find-the-largest-almost-missing-integer/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Slide a window of length `k` over the array. A value is "almost missing" when exactly one of these windows contains it. Return the largest such value, or `-1` if there is none.

## Idea

Count how many windows can contain a given position. When `1 < k < n`, every interior position lies in at least two windows, so only the first and the last element can live in exactly one window, and only if their value never appears anywhere else. Two special cases remain: `k == n` (one window holds everything, so the maximum wins) and `k == 1` (every element is its own window, so a value qualifies when it occurs exactly once).

## Steps

1. If `k == n`, return the maximum of the array.
2. Count occurrences of every value.
3. If `k == 1`, return the largest value with count 1, or `-1`.
4. Otherwise check `nums[0]` and `nums[n-1]`: each one is a candidate if its count is 1. Return the larger candidate, or `-1`.

## Complexity

- **Time:** O(n) for the count.
- **Space:** O(n) for the hash map.
