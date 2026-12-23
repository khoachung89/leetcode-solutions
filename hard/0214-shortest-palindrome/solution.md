# 214. Shortest Palindrome

**Difficulty:** Hard · **Tags:** String, Rolling Hash, String Matching, Hash Function, Manacher, Z Algorithm, Knuth–Morris–Pratt Algorithm · [Problem on LeetCode](https://leetcode.com/problems/shortest-palindrome/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We may only add characters in front of a string. Return the shortest palindrome that can be built this way.

## Idea

Whatever we prepend has to mirror the tail of `s`, so the question becomes: what is the longest prefix of `s` that is already a palindrome? Everything after that prefix, reversed, goes in front.

A prefix `p` of `s` is a palindrome exactly when `p` also appears as a suffix of `reverse(s)`. So we want the longest prefix of `s` that is a suffix of `reverse(s)`, which is what the KMP failure function computes for the string `s + "#" + reverse(s)`. The separator stops a match from running across the middle, and its last failure value is the length of the longest palindromic prefix. This replaces an O(n²) check of every prefix with one linear pass.

## Steps

1. Let `rev = reverse(s)` and `combined = s + "#" + rev`.
2. Build the KMP failure array of `combined`.
3. `keep = fail[last]` is the length of the longest palindromic prefix of `s`.
4. Return `rev[0 : n - keep] + s` (the reversed leftover tail, then `s`).

## Complexity

- **Time:** O(n), the failure function is linear.
- **Space:** O(n) for the combined string and the array.
