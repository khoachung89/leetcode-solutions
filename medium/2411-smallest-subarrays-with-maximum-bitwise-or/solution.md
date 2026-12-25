# 2411. Smallest Subarrays With Maximum Bitwise OR

**Difficulty:** Medium · **Tags:** Array, Binary Search, Bit Manipulation, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/smallest-subarrays-with-maximum-bitwise-or/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every starting index `i`, consider the bitwise OR of the whole suffix starting at `i` (the largest OR any subarray starting there can reach). Return, for each `i`, the length of the shortest subarray starting at `i` that already reaches that OR.

## Idea

The OR of the suffix is exactly the set of bits that appear somewhere at or after `i`. To collect a bit `b`, the subarray must extend at least to the nearest index `>= i` holding bit `b`. So the answer is decided by the farthest of these "nearest" indices over all bits. Scanning from right to left, the nearest index of each bit is easy to keep up to date: when we reach `i`, every bit of `nums[i]` now has nearest index `i`. If no bit is present at all, the answer is 1 (a subarray cannot be empty).

## Steps

1. Keep `nearest[b] = -1` for the 31 bits.
2. For `i` from the end down to 0: set `nearest[b] = i` for every bit of `nums[i]`.
3. `reach = max(i, nearest[b] for all b)`; the answer for `i` is `reach - i + 1`.

## Complexity

- **Time:** O(31 · n).
- **Space:** O(1) extra besides the output.
