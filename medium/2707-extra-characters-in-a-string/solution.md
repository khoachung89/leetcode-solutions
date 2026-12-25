# 2707. Extra Characters in a String

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Dynamic Programming, Trie · [Problem on LeetCode](https://leetcode.com/problems/extra-characters-in-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Cut the string into non-overlapping dictionary words, leaving some characters unused. Return the smallest possible number of unused characters.

## Idea
Look at the suffix starting at `i`. Its first character is either wasted (cost 1 plus the best for `i + 1`) or it begins a dictionary word `s[i:j]` (cost the best for `j`). Taking the minimum over these options from right to left gives the answer for the whole string. Strings are short (at most 50), so testing every substring against a hash set is cheap.

## Steps
1. Put the dictionary in a set; `dp[n] = 0`.
2. For `i` from `n - 1` down to `0`: start with `dp[i + 1] + 1`, then for every `j > i` with `s[i:j]` in the set take `min` with `dp[j]`.
3. Return `dp[0]`.

## Complexity
- **Time:** O(n³) in the worst case (n² substrings, each built and hashed in O(n)); a trie makes it O(n² + total dictionary length).
- **Space:** O(n + total dictionary length).
