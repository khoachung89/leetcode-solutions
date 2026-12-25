# 3040. Maximum Number of Operations With the Same Score II

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Memoization · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-operations-with-the-same-score-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An operation removes two elements from the ends of the array (both from the front, both from the back, or one from each end) and scores their sum. Find the most operations possible when every score must be the same.

## Idea

The first operation fixes the score, and it can only be one of three sums: `nums[0] + nums[1]`, `nums[n-2] + nums[n-1]` or `nums[0] + nums[n-1]`. For a fixed score, what remains after any number of operations is always a contiguous block `nums[l..r]`, so define `dp(l, r)` = most operations on that block. It tries the three removals whose sum equals the score and adds 1 to the matching smaller block. Every operation shrinks the block by 2, so only block lengths with the same parity as `n` matter; computing them bottom-up by length keeps just two rows.

## Steps

1. For each of the three candidate scores:
2. Start with length `n % 2` (no operation possible, value 0) and go up by 2.
3. For a block `[l, r]` of the current length take the best of: front pair → `1 + prev[l+2]`, back pair → `1 + prev[l]`, both ends → `1 + prev[l+1]` (only where the pair sums to the score), where `prev` holds blocks 2 shorter.
4. The value of the whole array is `prev[0]` at length `n`; return the maximum over the three scores.

## Complexity

- **Time:** O(n²) (about `3 · n² / 4` block evaluations).
- **Space:** O(n) for two rows.
