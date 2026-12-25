# 2537. Count the Number of Good Subarrays

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-good-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A subarray is called good when it holds at least `k` pairs of positions with equal values. Count how many contiguous subarrays of `nums` are good.

## Idea

The pair count of a window is monotone: growing a window never removes pairs. So if `nums[left..right]` is good, every window `nums[left..r]` with `r >= right` is good too, which gives `n - right` good subarrays starting at `left` at once.

The count can be maintained incrementally. When a value `x` enters a window that already holds `c` copies of it, the pair count grows by `c`; when a copy leaves and `c` copies remain, it shrinks by `c`. For each `right`, add `nums[right]`, then, while the window is good, count `n - right` subarrays for the current `left` and move `left` forward.

## Steps

1. Keep a hash map `cnt` of values in the window, the number `pairs`, and `left = 0`.
2. For each `right`: `pairs += cnt[x]`, then `cnt[x]++`.
3. While `pairs >= k`: add `n - right` to the answer, decrement `cnt[nums[left]]`, subtract its new count from `pairs`, and advance `left`.
4. Return the answer as a 64-bit integer.

## Complexity

- **Time:** O(n); each index enters and leaves the window once.
- **Space:** O(n) for the hash map.
