# 2972. Count the Number of Incremovable Subarrays II

**Difficulty:** Hard · **Tags:** Array, Two Pointers, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-incremovable-subarrays-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same question as 2970, on an array large enough that brute force is out: count the non-empty contiguous pieces whose removal leaves a strictly increasing array (an empty leftover counts).

## Idea

Removing `nums[l..r]` keeps the prefix `nums[0..l-1]` and the suffix `nums[r+1..]`. The leftover is increasing exactly when the prefix is increasing, the suffix is increasing, and the prefix's last value is below the suffix's first value. So only the longest increasing prefix and the longest increasing suffix matter.

Fix the first kept suffix index `j` (or "no suffix"). The valid `l` are `0..i+1`, where `i` is the last prefix index with `nums[i] < nums[j]`. Moving `j` left makes `nums[j]` smaller, so that `i` can only move left: two pointers, no binary search needed (binary search on the prefix also works in O(n log n)).

If the whole array is already increasing, the answer is simply `n(n+1)/2`. The count can reach about `5 * 10^9`, so use 64-bit integers.

## Steps

1. Find `i`, the last index of the longest increasing prefix; if `i == n-1`, return `n(n+1)/2`.
2. Start with `total = i + 2` (empty suffix: `l` in `0..i+1`).
3. For `j` from `n-1` down: move `i` left while `i >= 0` and `nums[i] >= nums[j]`; add `i + 2`; stop when `nums[j-1] >= nums[j]` (the suffix cannot extend).
4. Return `total`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
