# 3101. Count Alternating Subarrays

**Difficulty:** Medium · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/count-alternating-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a binary array, count the subarrays in which no two neighbouring elements are equal.

## Idea

Count subarrays by their right end. If the longest alternating run ending at index `i` has length `L`, then exactly `L` alternating subarrays end at `i` (start anywhere inside that run). `L` extends by 1 when `nums[i] != nums[i - 1]` and resets to 1 otherwise. Summing `L` over all indices gives the answer. The total can reach about 5·10^9, so it needs a 64-bit integer.

## Steps

1. `run = 0`, `total = 0`.
2. For each `i`: `run = run + 1` if `i > 0` and `nums[i] != nums[i - 1]`, else `run = 1`; add `run` to `total`.
3. Return `total`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
