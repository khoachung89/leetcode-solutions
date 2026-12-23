# 730. Count Different Palindromic Subsequences

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-different-palindromic-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the distinct non-empty palindromic subsequences of a string over the letters a, b, c, d, modulo 10^9 + 7.

## Idea

Let `dp[i][j]` be the number of distinct palindromes in `s[i..j]`.

- If `s[i] != s[j]`, every palindrome avoids at least one end, so inclusion-exclusion gives `dp[i+1][j] + dp[i][j-1] - dp[i+1][j-1]`.
- If `s[i] == s[j] = c`, take the inner palindromes as they are and wrapped in `c...c`: that is `2 · dp[i+1][j-1]`. Then fix the double counting with the positions `low` and `high` of the first and last `c` strictly inside:
  - no `c` inside: add 2 (the strings `c` and `cc`);
  - exactly one `c` inside: add 1 (`cc` is new, `c` was already counted);
  - two or more: subtract `dp[low+1][high-1]`, because wrapping those inner palindromes in `c...c` was already counted inside `s[low..high]`.

Precomputing the next and previous occurrence of each character gives `low` and `high` in O(1).

## Steps

1. Precompute `nxt[i]` (next index of `s[i]` after i) and `prv[j]` (previous index of `s[j]` before j).
2. Fill `dp` for i from n-1 down to 0 and j from i+1 up, with `dp[i][i] = 1`, using the rules above.
3. Take every value modulo 10^9 + 7 (keeping it non-negative after a subtraction).
4. Return `dp[0][n-1]`.

## Complexity

- **Time:** O(n²)
- **Space:** O(n²)
