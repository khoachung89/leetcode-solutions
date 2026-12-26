# 526. Beautiful Arrangement

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/beautiful-arrangement/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the orderings of the numbers `1..n` in which, at every position `i` (1-based), the number placed there divides `i` or is divisible by `i`.

## Idea

Fill the positions from left to right. When the first `p` positions are filled, the only thing that matters for the rest is **which** numbers are used, not in what order; the next position is always `p + 1`. So the state is the set of used numbers, a bitmask of `n` bits, and the position is its popcount. Many different partial orderings collapse into the same mask, which is why this beats plain backtracking.

## Steps

1. `dp[0] = 1`; `dp[mask]` is the number of valid ways to fill positions `1..popcount(mask)` with exactly the numbers in `mask`.
2. Go through masks in increasing order (adding a bit always makes the mask larger). For each reachable mask, `pos = popcount(mask) + 1`.
3. For every unused number `k` with `k % pos == 0` or `pos % k == 0`, add `dp[mask]` to `dp[mask | bit(k)]`.
4. Return `dp[(1 << n) - 1]`.

## Complexity

- **Time:** O(2ⁿ · n).
- **Space:** O(2ⁿ).
