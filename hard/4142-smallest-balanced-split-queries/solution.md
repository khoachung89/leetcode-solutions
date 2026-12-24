# 4142. Smallest Balanced Split Queries

**Difficulty:** Hard · **Tags:** Hash Table, String, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/smallest-balanced-split-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each query keeps only the letters in an alphabet range `c..d`. A cut after index `i` is balanced when the prefix and the suffix contain the same number of distinct kept letters. For every query, report the first balanced cut, or `-1`.

## Idea

For one query, let `left(i)` be the number of kept letters whose first occurrence is at most `i`, and `right(i)` the number whose last occurrence is after `i`. As `i` grows, `left` can only rise and `right` can only fall, so `f(i) = left(i) - right(i)` never decreases. Moreover `f` only changes at a first or a last occurrence of a kept letter.

So the first `i` with `f(i) = 0` must be either `0` or one of at most 52 such positions: check them in increasing order and stop once `f` turns positive. A letter range has at most 351 different forms, and we memoise by query string, so each query costs O(1) amortised after an O(26²) check per distinct range.

Note that a query whose letters never appear gives `f ≡ 0`, so the answer is `0`.

## Steps

1. Record the first and last index of each letter.
2. For a range, collect the present letters and the candidate cuts `{0} ∪ firsts ∪ lasts` (only those `<= n - 2`).
3. Scan candidates in order; compute `left` and `right`; return the first one where they are equal, stop early when `left > right`.
4. Memoise the result per query string.

## Complexity

- **Time:** O(n + q + 351 · 26²).
- **Space:** O(q) for the answers and the memo.
