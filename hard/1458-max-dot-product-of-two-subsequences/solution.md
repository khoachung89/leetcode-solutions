# 1458. Max Dot Product of Two Subsequences

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Longest Common Subsequence · [Problem on LeetCode](https://leetcode.com/problems/max-dot-product-of-two-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose a non-empty subsequence from each of two integer arrays, both of the same length, and pair their elements in order. Return the largest possible sum of the pairwise products.

## Idea

This is the longest-common-subsequence grid with products instead of matches. Let `dp[i][j]` be the best sum using only the first `i` elements of `nums1` and the first `j` of `nums2`, with at least one pair chosen. The last elements either form a pair or one of them is skipped:

- pair them: `nums1[i-1] * nums2[j-1] + max(dp[i-1][j-1], 0)`: if the best earlier sum is negative, start fresh with this pair alone;
- skip `nums1[i-1]`: `dp[i-1][j]`;
- skip `nums2[j-1]`: `dp[i][j-1]`.

The "non-empty" rule is the trap: with an empty start worth 0, all-negative products would wrongly give 0. Using minus infinity for "no pair yet" and `max(..., 0)` only when extending keeps at least one pair.

## Steps

1. Keep one row `prev` of length `m + 1`, all minus infinity.
2. For each `a` in `nums1`, build a new row `cur` from the three choices above.
3. Replace `prev` with `cur`; the answer is `prev[m]` at the end.

## Complexity

- **Time:** O(n · m).
- **Space:** O(m) with two rows.
