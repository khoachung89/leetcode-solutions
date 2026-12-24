# 1392. Longest Happy Prefix

**Difficulty:** Hard · **Tags:** String, Rolling Hash, String Matching, Hash Function, Z Algorithm, Knuth–Morris–Pratt Algorithm · [Problem on LeetCode](https://leetcode.com/problems/longest-happy-prefix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the longest string that is both a prefix and a suffix of `s` without being `s` itself (a "border" of `s`). Return the empty string when there is none.

## Idea

Comparing every candidate length directly costs O(n^2) and is too slow for 10^5 characters. The **prefix function** from the Knuth–Morris–Pratt algorithm computes, for every position `i`, the length `pi[i]` of the longest border of `s[0..i]`. The answer is simply `s[0 .. pi[n-1])`.

The prefix function is built left to right with a pointer `k` = the border length of the previous prefix:

- if `s[i] == s[k]`, the border grows by one;
- otherwise the next candidate is the border of that border, `pi[k - 1]`, because any border of `s[0..i]` minus its last character is a border of `s[0..i-1]`, and borders of a string are exactly its longest border, the border of that, and so on.

Each step of `i` raises `k` by at most one and every fallback lowers it, so the total work is linear.

A rolling hash over prefix and suffix lengths also works in O(n), but it can produce false matches unless the hash is checked carefully; KMP is exact.

## Steps

1. `pi = [0] * n`, `k = 0`.
2. For `i` from 1 to `n - 1`: while `k > 0` and `s[i] != s[k]`, set `k = pi[k - 1]`; if `s[i] == s[k]`, increment `k`; store `pi[i] = k`.
3. Return `s[:pi[n - 1]]`.

## Complexity

- **Time:** O(n), amortised over the fallbacks.
- **Space:** O(n) for the prefix function.
