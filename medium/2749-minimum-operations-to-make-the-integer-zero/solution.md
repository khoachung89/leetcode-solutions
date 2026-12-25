# 2749. Minimum Operations to Make the Integer Zero

**Difficulty:** Medium · **Tags:** Bit Manipulation, Brainteaser, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-the-integer-zero/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation subtracts `2^i + num2` from `num1`, for any `i` from 0 to 60. Find the fewest operations that bring `num1` to exactly zero, or `-1` if it cannot be done.

## Idea

Fix the number of operations `k`. The `num2` parts add up to `k * num2` no matter which powers we pick, so the powers of two alone must sum to `x = num1 - k * num2`. A positive number is a sum of exactly `k` powers of two (repeats allowed) exactly when `popcount(x) <= k <= x`: the binary form gives the fewest terms, splitting one `2^i` into two `2^(i-1)` adds one term at a time, and the most terms is `x` ones. So try `k = 1, 2, ...` and return the first that fits. Since `x` stays below about `2^36`, popcount is at most 36 and a fitting `k` (if any) appears well before 60.

## Steps

1. For `k` from 1 to 60, compute `x = num1 - k * num2` (in 64 bits).
2. If `x < k`, this `k` fails; when `num2 >= 0` all larger `k` fail too, so stop.
3. Otherwise, if `popcount(x) <= k`, return `k`.
4. Return `-1`.

## Complexity

- **Time:** O(60 · log x), effectively constant.
- **Space:** O(1).
