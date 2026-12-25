# 2470. Number of Subarrays With LCM Equal to K

**Difficulty:** Medium · **Tags:** Array, Math, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/number-of-subarrays-with-lcm-equal-to-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the subarrays whose least common multiple is exactly `k`.

## Idea

Fix the start `i` and extend the end `j`, keeping the running LCM: `lcm = lcm / gcd(lcm, x) * x`. Two facts make this fast:

- The running LCM never decreases, and every later LCM is a multiple of the current one.
- If the LCM ever stops dividing `k`, no extension can bring it back to `k`, so we can stop extending this start.

While it still divides `k`, it stays at most `k` (at most 1000), so no overflow. Count the positions where it equals `k`. With `n <= 1000`, the O(n^2) double loop is comfortably fast.

## Steps

1. For each start `i`, set `lcm = 1`.
2. For `j = i, i + 1, ...`, update `lcm` with `nums[j]`.
3. If `k % lcm != 0`, break; if `lcm == k`, count it.

## Complexity

- **Time:** O(n^2 log k): each step does one gcd.
- **Space:** O(1).
