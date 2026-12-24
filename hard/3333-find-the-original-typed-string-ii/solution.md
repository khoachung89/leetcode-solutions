# 3333. Find the Original Typed String II

**Difficulty:** Hard · **Tags:** String, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/find-the-original-typed-string-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The typed word may contain any number of stretched runs; the intended word had at least `k` letters. Count the possible intended words modulo 10^9 + 7.

## Idea

Every run of length `L` could have been 1..L letters, independently, giving the product of the run lengths. Counting those of length at least `k` directly is awkward, so count the complement: choices of total length below `k`. That only matters when there are fewer than `k` runs (otherwise every choice is long enough), so the DP is bounded by `k`. Each run keeps one letter plus 0..L-1 extras, and the extras must total at most `k - 1 - runs`; prefix sums make each run's transition linear.

## Steps

1. Split the word into run lengths and multiply them (mod p).
2. If the number of runs `m` is at least `k`, return the product.
3. Otherwise let `limit = k - 1 - m` and DP over extras: `dp[e]` ways to use exactly `e` extras. For a run of length `L`, `new[e] = dp[e] + ... + dp[e - L + 1]`, using prefix sums.
4. Return `product - sum(dp)` (mod p).

## Complexity

- **Time:** O(n + m * k), with `m < k` in the DP case.
- **Space:** O(k).
