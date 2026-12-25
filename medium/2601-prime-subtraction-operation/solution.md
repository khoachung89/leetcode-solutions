# 2601. Prime Subtraction Operation

**Difficulty:** Medium · **Tags:** Array, Math, Binary Search, Greedy, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/prime-subtraction-operation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each element may be reduced at most once by a prime strictly smaller than it. Decide whether the array can be made strictly increasing that way.

## Idea

Go left to right and keep every element as small as possible, because a smaller value leaves the most room for everything after it. For element `x` with predecessor `prev`, the result must stay above `prev`, so the prime must satisfy `p < x - prev`. The largest such prime gives the smallest valid value. If no prime fits we keep `x` unchanged; if even then `x <= prev`, the answer is false.

## Steps

1. Sieve the primes up to `max(nums)` and keep them in a sorted list.
2. `prev = 0`. For each `x`: binary search the largest prime below `x - prev`; if it exists subtract it.
3. If `x <= prev`, return false; otherwise `prev = x`.
4. Return true.

## Complexity

- **Time:** O(M log log M + n log M), where `M = max(nums)` (the sieve plus one binary search per element).
- **Space:** O(M) for the sieve.
