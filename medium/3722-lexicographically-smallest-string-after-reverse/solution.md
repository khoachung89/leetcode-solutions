# 3722. Lexicographically Smallest String After Reverse

**Difficulty:** Medium · **Tags:** Two Pointers, Binary Search, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/lexicographically-smallest-string-after-reverse/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Do exactly one operation, reversing either the first `k` or the last `k` characters for some `k`, and return the smallest string you can get.

## Idea

There are only `2n` possible results (`k = 1` reverses nothing, so the original string is among them). With `n` up to 1000, building and comparing every candidate costs O(n^2), which is fast enough.

## Steps

1. Start with `best = s`.
2. For every `k` from 1 to `n`, build the string with the first `k` characters reversed and the one with the last `k` reversed.
3. Keep the smallest one.

## Complexity

- **Time:** O(n^2).
- **Space:** O(n).
