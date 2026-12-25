# 2430. Maximum Deletions on a String

**Difficulty:** Hard · **Tags:** String, Dynamic Programming, Rolling Hash, String Matching, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/maximum-deletions-on-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In one operation we either delete the whole remaining string, or delete its first `k` characters when they are immediately repeated by the next `k` characters. Return the largest number of operations that empties the string.

## Idea

What is left is always a suffix of `s`, so let `dp[i]` be the most operations that empty the suffix starting at `i`. Deleting everything at once gives 1. Removing the first `k` characters is allowed when the suffixes at `i` and `i + k` share a common prefix of length at least `k`, and then we continue with `dp[i + k]`. So `dp[i] = max(1, 1 + dp[i + k])` over valid `k`.

The test "first `k` characters repeat" is answered in O(1) by a longest-common-prefix table: `lcp[i][j] = lcp[i + 1][j + 1] + 1` if `s[i] == s[j]`, else 0. Row `i` only needs row `i + 1`, and `dp` is filled from the right too, so two rows of the table are enough. A string made of one repeated character is answered directly with `n`.

## Steps

1. If every character equals `s[0]`, return `n`.
2. For `i` from `n - 1` down to 0, build row `cur` from the previous row `nxt`: for `j > i`, `cur[j] = nxt[j + 1] + 1` when `s[i] == s[j]`, else 0.
3. While building it, with `k = j - i`, if `cur[j] >= k` then `dp[i] = max(dp[i], dp[j] + 1)`; `dp[i]` starts at 1.
4. Swap rows and continue; return `dp[0]`.

## Complexity

- **Time:** O(n²).
- **Space:** O(n), two LCP rows and the `dp` array.
