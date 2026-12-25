# 4150. Count Good Arrays

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-good-arrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each position `i` must receive a value between `1` and `nums[i]`, and neighbouring values may differ by at most 1. Count the possible arrays modulo `10^9 + 7`.

## Idea

Building the array left to right, the only thing the future cares about is the last value. All caps are at most 100, so `dp[v]` = number of valid prefixes ending with value `v` is a vector of length 100. The next position may hold `v` only if `v <= nums[i]` and the previous value was `v - 1`, `v` or `v + 1`:

`dp'[v] = dp[v - 1] + dp[v] + dp[v + 1]` for `1 <= v <= nums[i]`, else 0.

## Steps

1. `dp[v] = 1` for `1 <= v <= nums[0]`.
2. For each next cap, build `dp'` with the rule above (mod `10^9 + 7`).
3. Return the sum of the final `dp`.

## Complexity

- **Time:** O(n · 100).
- **Space:** O(100).
