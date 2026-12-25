# 139. Word Break

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Dynamic Programming, Trie, Memoization, Brute-Force Search · [Problem on LeetCode](https://leetcode.com/problems/word-break/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a string can be cut into pieces so that every piece is a word from a given dictionary. Words may be reused any number of times.

## Idea

Trying every way to cut the string is exponential, but the question "can the prefix of length `i` be split?" depends only on `i`. A prefix of length `i` is splittable exactly when some dictionary word ends at `i` and the prefix before that word is splittable. That gives a DP over end positions.

Instead of trying every start `j < i`, try only the distinct word lengths: the last piece must be a dictionary word, so its length must be one of them.

## Steps

1. Put the words in a hash set and collect their distinct lengths, sorted.
2. `ok[0] = true` (the empty prefix is trivially splittable).
3. For `i = 1..n`, for each length `L <= i`: if `ok[i - L]` and `s[i-L:i]` is a word, set `ok[i] = true` and stop.
4. Return `ok[n]`.

## Complexity

- **Time:** O(n · k · m), where k is the number of distinct word lengths and m the longest word (for the substring and hash).
- **Space:** O(n) for the table plus the word set.
