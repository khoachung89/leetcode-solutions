# 2559. Count Vowel Strings in Ranges

**Difficulty:** Medium · **Tags:** Array, String, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-vowel-strings-in-ranges/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Call a word good when its first and last letters are both vowels. For many index ranges over a list of words, report how many good words lie inside each range.

## Idea

Turn each word into a flag (1 if good, 0 if not). A range count is then a range sum of flags, and range sums over a fixed array are answered in O(1) each with a prefix-sum array.

## Steps

1. Build `prefix` of length `n + 1` with `prefix[0] = 0` and `prefix[i + 1] = prefix[i] + flag(words[i])`.
2. For a query `[l, r]`, the answer is `prefix[r + 1] - prefix[l]`.

## Complexity

- **Time:** O(n + q): one pass over the words, O(1) per query.
- **Space:** O(n) for the prefix array (plus the answer list).
