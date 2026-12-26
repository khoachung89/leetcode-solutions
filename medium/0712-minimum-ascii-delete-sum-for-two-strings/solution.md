# 712. Minimum ASCII Delete Sum for Two Strings

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Longest Common Subsequence · [Problem on LeetCode](https://leetcode.com/problems/minimum-ascii-delete-sum-for-two-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Delete characters from two strings until they are identical, paying the ASCII code of every deleted character. Return the smallest possible total cost.

## Idea

What survives in both strings is a common subsequence; everything else gets deleted. So this is the edit-distance / LCS pattern on prefixes, with a weighted cost. Let `dp[i][j]` be the cheapest way to make `s1[:i]` and `s2[:j]` equal:

- If one prefix is empty, the other must be deleted completely (sum of its codes).
- If the last characters match, keep both for free: `dp[i][j] = dp[i-1][j-1]`.
- Otherwise delete one of the two last characters: `min(dp[i-1][j] + code(s1[i-1]), dp[i][j-1] + code(s2[j-1]))`.

Each row only needs the row above, so one array plus a saved diagonal value is enough.

## Steps

1. Fill row 0: `dp[j]` = sum of the codes of `s2[:j]`.
2. For each character `a` of `s1`: remember the old `dp[0]` as the diagonal, add `code(a)` to `dp[0]`.
3. For each `j`, save the old `dp[j]` (the value above), then apply the match / delete rule, then move the saved value into the diagonal.
4. Return `dp[len(s2)]`.

## Complexity

- **Time:** O(m · n).
- **Space:** O(n), one row.
