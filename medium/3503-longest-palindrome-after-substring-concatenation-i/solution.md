# 3503. Longest Palindrome After Substring Concatenation I

**Difficulty:** Medium · **Tags:** Two Pointers, String, Dynamic Programming, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/longest-palindrome-after-substring-concatenation-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Take any substring of `s` (possibly empty) and any substring of `t` (possibly empty), put the first before the second, and return the length of the longest palindrome you can build this way. Both strings have length at most 30.

## Idea

With length 30 brute force over all substring pairs would pass, but there is a cleaner O(n·m) view that also solves part II.

A palindrome `X + Y` with `X` from `s` and `Y` from `t` has the shape `A + P + reverse(A)`, where `A` is a prefix of `X`, `reverse(A)` is a suffix of `Y`, and the middle `P` is a palindrome lying entirely in `s` (right after `A`) or entirely in `t` (right before `reverse(A)`). If one side is empty, the answer is just a palindrome inside one string.

So precompute:

- `startS[i]`: the longest palindrome in `s` starting at `i`;
- `endT[j]`: the longest palindrome in `t` ending at `j`;
- `match[i][j]`: the largest `k` with `s[i..i+k-1]` equal to `t[j-k+1..j]` read backwards. It satisfies `match[i][j] = 1 + match[i+1][j-1]` when `s[i] == t[j]`, else 0.

For every pair with `k = match[i][j] > 0`, the candidate is `2k + max(startS[i+k], endT[j-k])`. Using the full `k` is never worse than a shorter mirror: shortening the mirror by `d` frees at most `2d` characters, and trimming `d` characters from each end of the middle palindrome keeps it a palindrome. Also consider palindromes inside `s` or `t` alone.

## Steps

1. Expand around every centre of `s` and `t` to fill `startS` and `endT`.
2. Fill `match` with `i` going down and `j` going up.
3. Take the best of the single-string palindromes and all `2k + middle` candidates.

## Complexity

- **Time:** O(n² + m² + n·m).
- **Space:** O(n·m).
