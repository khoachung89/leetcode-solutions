# 459. Repeated Substring Pattern

**Difficulty:** Easy · **Tags:** String, String Matching, Z Algorithm, Knuth–Morris–Pratt Algorithm · [Problem on LeetCode](https://leetcode.com/problems/repeated-substring-pattern/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a string is made of two or more back-to-back copies of one of its substrings, such as `"xyxyxy"` from `"xy"`.

## Idea

Trying every block length that divides `n` and comparing works in O(n · d(n)), which is fine, but the KMP **prefix function** answers it in one linear pass. `pi[n - 1]` is the length of the longest proper prefix that is also a suffix (the longest "border"). A string with a border of length `b` has period `p = n - b`: shifting it by `p` lines it up with itself. The longest border gives the **smallest** period, and the string is a whole number of copies of its first `p` characters exactly when `p` divides `n` (and `p < n`, that is, the border is non-empty).

A neat equivalent check: `s` is a repetition iff `s` occurs inside `(s + s)` with the first and last characters removed. The prefix-function version is used here because it also teaches the general tool.

## Steps

1. Build the prefix function: for each `i`, start from `k = pi[i - 1]`, fall back with `k = pi[k - 1]` while `s[i] != s[k]`, extend by one if the characters match, store `pi[i] = k`.
2. Let `border = pi[n - 1]`.
3. Return `border > 0 and n % (n - border) == 0`.

## Complexity

- **Time:** O(n), the fallback steps are paid for by earlier extensions.
- **Space:** O(n) for the prefix array.
