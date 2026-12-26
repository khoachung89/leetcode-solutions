# 1524. Number of Sub-arrays With Odd Sum

**Difficulty:** Medium · **Tags:** Array, Math, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/number-of-sub-arrays-with-odd-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the contiguous subarrays of a positive integer array whose sum is odd, modulo 10^9 + 7.

## Idea
A subarray `(i, j]` has sum `P[j] - P[i]` where `P` is the prefix sum. That difference is odd exactly when the two prefixes have different parities. So only the parity of each prefix matters: walking left to right, a new odd prefix forms an odd subarray with every earlier even prefix (the empty prefix included), and a new even prefix with every earlier odd one.

## Steps
1. Keep `even = 1` (the empty prefix), `odd = 0`, the running parity and the answer `total = 0`.
2. For each `x`: flip the parity if `x` is odd.
3. If the parity is odd, add `even` to `total` and increase `odd`; otherwise add `odd` and increase `even`.
4. Return `total` modulo 10^9 + 7.

## Complexity
- **Time:** O(n), one pass.
- **Space:** O(1).
