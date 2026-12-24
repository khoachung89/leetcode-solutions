# 1092. Shortest Common Supersequence

**Difficulty:** Hard · **Tags:** String, Dynamic Programming, Longest Common Subsequence · [Problem on LeetCode](https://leetcode.com/problems/shortest-common-supersequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a shortest string that contains both given strings as subsequences (their characters appear in it in order, not necessarily next to each other). Any shortest answer is accepted.

## Idea

A supersequence must hold every character of both strings; the only saving comes from characters that can serve both strings at once. Those shared characters must appear in the same order in both strings, so they form a common subsequence, and the most we can share is a longest common subsequence (LCS). Hence the answer's length is `len(str1) + len(str2) - LCS`, and the work is to *build* it, not just measure it.

Compute the LCS table on suffixes, `dp[i][j]` = LCS of `str1[i:]` and `str2[j:]`, so the reconstruction can walk forwards. At `(i, j)`:

- equal characters: write it once and advance both (taking a match is always optimal);
- otherwise drop the side whose removal keeps the LCS: if `dp[i + 1][j] >= dp[i][j + 1]`, `str1[i]` is not needed in the LCS, so write it and advance `i`; else write `str2[j]` and advance `j`.

When one string runs out, append the rest of the other. Every character is written exactly once, except the LCS characters, which are written once for both strings.

Ties make many answers valid, so the tests judge with the `shortestSupersequence` validator (both strings are subsequences, and the length is minimal).

## Steps

1. Fill `dp` from the bottom-right corner: `dp[i][j] = dp[i + 1][j + 1] + 1` on a match, else `max(dp[i + 1][j], dp[i][j + 1])`.
2. Walk `i, j` from 0 as described, appending characters.
3. Append the leftovers `str1[i:]` and `str2[j:]`.

## Complexity

- **Time:** O(m · n) for the table, plus O(m + n) for the walk.
- **Space:** O(m · n) for the table (needed to reconstruct the string).
