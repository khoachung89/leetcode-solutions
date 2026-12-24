# 2547. Minimum Cost to Split an Array

**Difficulty:** Hard · **Tags:** Array, Hash Table, Dynamic Programming, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-split-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut the array into contiguous pieces. Each piece costs `k` plus the number of its elements whose value occurs more than once inside that piece. Find the cheapest way to cut.

## Idea

This is a classic partition DP: `dp[i]` is the cheapest cost of the first `i` elements, and the last piece is `nums[j..i-1]` for some `j`. The only hard part is the cost of a piece. Fix the right end `i` and extend the left end `j` downwards one step at a time while keeping a count per value; the number of "repeated" elements (call it `trimmed`) changes in O(1): when a value's count becomes 2 both copies start counting (+2), and every later copy adds 1. So each pair `(j, i)` costs O(1) and the whole DP is O(n^2).

## Steps

1. `dp[0] = 0`.
2. For each `i` from 1 to `n`: clear the counts, set `trimmed = 0`, and walk `j` from `i - 1` down to 0.
3. Add `nums[j]` to the counts; update `trimmed` (+2 when the count reaches 2, +1 when it goes beyond).
4. Take `dp[i] = min(dp[j] + k + trimmed)` over all `j`.
5. Return `dp[n]` (use 64-bit sums in C#, since `dp[j] + k` can pass the 32-bit limit).

## Complexity

- **Time:** O(n^2).
- **Space:** O(n) for the DP and the counts (values are below `n`).
