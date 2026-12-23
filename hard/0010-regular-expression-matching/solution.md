# 10. Regular Expression Matching

**Difficulty:** Hard · **Tags:** String, Dynamic Programming, Recursion · [Problem on LeetCode](https://leetcode.com/problems/regular-expression-matching/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a pattern matches a whole string, where `.` in the pattern stands for any single character and `*` means "zero or more copies of the character just before it".

## Idea

Look at the problem from the front of both strings. Call `first` true when the first character of `s` exists and equals the first pattern character (or that character is `.`).

- If the pattern's second character is **not** `*`, the first characters must match and the rest of `s` must match the rest of `p`.
- If it **is** `*`, the pair `x*` has two choices:
  - use it zero times: skip the two pattern characters and match `s` against `p[2:]`;
  - use it once more: if `first` holds, drop one character from `s` and keep the same pattern (the `x*` can still be used again).

This recursion only ever asks about a suffix of `s` and a suffix of `p`, so there are just `(m+1) × (n+1)` different questions. Store their answers in a table `dp[i][j]` = "does `s[i:]` match `p[j:]`?" and fill it from the ends backwards, so every answer we need is already computed.

## Steps

1. Make a `(m+1) × (n+1)` table of `false`; set `dp[m][n] = true` (empty matches empty).
2. For `i` from `m` down to `0`, and `j` from `n-1` down to `0`:
   - `first = i < m and (p[j] == s[i] or p[j] == '.')`.
   - If `p[j+1] == '*'`: `dp[i][j] = dp[i][j+2] or (first and dp[i+1][j])`.
   - Else: `dp[i][j] = first and dp[i+1][j+1]`.
3. Return `dp[0][0]`.

Row `i = m` (empty rest of `s`) matters: patterns such as `"a*b*"` can still match an empty string by skipping every `x*` pair.

## Complexity

- **Time:** O(m · n).
- **Space:** O(m · n) for the table (it can be cut to two rows of size n + 1).
