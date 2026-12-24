# 2842. Count K-Subsequences of a String With Maximum Beauty

**Difficulty:** Hard · **Tags:** Hash Table, Math, String, Greedy, Sorting, Combinatorics, Fermat's Little Theorem · [Problem on LeetCode](https://leetcode.com/problems/count-k-subsequences-of-a-string-with-maximum-beauty/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick a subsequence of length `k` whose letters are all different. Its score is the sum, over its letters, of how often each letter occurs in the whole string. Count the subsequences (by index sets) that reach the highest possible score, modulo `10^9 + 7`.

## Idea

The score depends only on which letters are used, not on which occurrences. So the best score comes from the `k` letters with the largest frequencies. Sort the frequencies in decreasing order and let `x` be the `k`-th one.

- Every letter with frequency above `x` must be in the subsequence.
- Among the `t` letters with frequency exactly `x`, we need `r` more of them, and any `r` will do: `C(t, r)` choices.
- Once the letters are fixed, each letter `c` can be taken from any of its `freq(c)` positions, independently.

The answer is the product of the frequencies above `x`, times `C(t, r)`, times `x^r`. If the string has fewer than `k` distinct letters, the answer is 0.

## Steps

1. Count the 26 letter frequencies and keep the non-zero ones, sorted in decreasing order.
2. If `k` exceeds their number, return 0.
3. Let `x = f[k-1]`. Multiply together all frequencies `> x` and count them as `above`.
4. Let `t` be the number of frequencies equal to `x` and `r = k - above`.
5. Return `product * C(t, r) * x^r` modulo `10^9 + 7`. Since `t <= 26`, `C(t, r)` is computed exactly.

## Complexity

- **Time:** O(n + 26 log 26).
- **Space:** O(26).
