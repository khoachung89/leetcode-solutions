# 2825. Make String a Subsequence Using Cyclic Increments

**Difficulty:** Medium · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/make-string-a-subsequence-using-cyclic-increments/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may pick any set of positions in `str1` and bump each picked letter to the next one in the alphabet (with `z` wrapping to `a`), once. Decide whether `str2` can then be a subsequence of `str1`.

## Idea

Each letter of `str1` is used at most once in a match and can only be itself or its successor, so a position matches `str2[j]` if `c == str2[j]` or `next(c) == str2[j]`. Choosing which positions to increment is then free: we only increment the ones we use. That reduces the task to the classic greedy subsequence check, where matching the current character of `str2` as early as possible is never worse.

## Steps

1. Keep a pointer `j` into `str2`.
2. Walk through `str1`; when the current letter, or its cyclic successor, equals `str2[j]`, advance `j`.
3. Stop early when `j` reaches the end of `str2`.
4. Return whether `j == len(str2)`.

## Complexity

- **Time:** O(n + m).
- **Space:** O(1).
