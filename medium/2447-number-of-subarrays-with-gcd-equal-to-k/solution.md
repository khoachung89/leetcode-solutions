# 2447. Number of Subarrays With GCD Equal to K

**Difficulty:** Medium · **Tags:** Array, Math, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/number-of-subarrays-with-gcd-equal-to-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the contiguous subarrays whose greatest common divisor is exactly `k`.

## Idea

Fix the start `i` and extend the end `j` one step at a time, updating `g = gcd(g, nums[j])` (with `gcd(0, x) = x`). Extending a subarray can only keep its gcd or make it a divisor of the old one. Two consequences:

- Once `k` no longer divides `g`, it never will again for this start, so we can stop extending.
- Each time the gcd actually changes it at least halves, so it takes only O(log max) distinct values per start.

With `n <= 1000`, the double loop with this early break is fast. For much larger arrays, keep for each end the short list of distinct gcds of subarrays ending there and their counts.

## Steps

1. For each start `i`, set `g = 0`.
2. For `j = i, i + 1, ...`: set `g = gcd(g, nums[j])`; if `g % k != 0`, stop; if `g == k`, count one.
3. Return the count.

## Complexity

- **Time:** O(n² · log max) in the worst case.
- **Space:** O(1).
