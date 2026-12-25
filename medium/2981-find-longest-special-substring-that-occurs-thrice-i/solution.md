# 2981. Find Longest Special Substring That Occurs Thrice I

**Difficulty:** Medium · **Tags:** Hash Table, String, Binary Search, Sliding Window, Counting · [Problem on LeetCode](https://leetcode.com/problems/find-longest-special-substring-that-occurs-thrice-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A "special" string is one letter repeated. Find the length of the longest special substring that appears at least three times in `s` (occurrences may overlap), or -1 if none does.

## Idea

Every special substring lives inside a maximal run of one letter. A run of length L contains `L - k + 1` copies of the length-k block. For a fixed letter only its three longest runs `a ≥ b ≥ c` matter:

- the longest run alone gives three copies of length `a - 2`;
- the two longest runs give three copies of length `min(a - 1, b)` (two from the first, one from the second; if `a == b` this is `a - 1`);
- three runs give length `c`.

The answer is the best of these over all letters. The brute force over all lengths works for the small version, but the run-based formula is linear and serves both versions.

## Steps

1. Scan `s` into maximal runs.
2. For each letter keep its three longest runs (pad with 0).
3. For each letter compute `max(a - 2, min(a - 1, b), c)`.
4. Return the largest value if it is positive, otherwise -1.

## Complexity

- **Time:** O(n).
- **Space:** O(26 · 3) = O(1).
