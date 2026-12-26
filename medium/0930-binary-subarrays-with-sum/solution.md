# 930. Binary Subarrays With Sum

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/binary-subarrays-with-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an array of 0s and 1s, count the contiguous non-empty pieces whose elements add up to a given value.

## Idea

A subarray `(i, j]` sums to `goal` exactly when `prefix[j] - prefix[i] = goal`. So while sweeping, every earlier prefix equal to `prefix[j] - goal` ends one valid subarray at `j`. Because the array holds only 0s and 1s, prefix sums lie in `0..n`, so a plain array can count them instead of a hash map.

## Steps

1. Keep `count[p]`, the number of prefixes seen so far with sum `p`; start with `count[0] = 1` (the empty prefix).
2. Walk the array, adding each element to `prefix`.
3. If `prefix - goal >= 0`, add `count[prefix - goal]` to the answer.
4. Increment `count[prefix]`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(n) for the counts.
