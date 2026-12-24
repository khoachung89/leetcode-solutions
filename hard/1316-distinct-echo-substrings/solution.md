# 1316. Distinct Echo Substrings

**Difficulty:** Hard · **Tags:** String, Trie, Rolling Hash, Suffix Array, Hash Function, Suffix Automaton, Suffix Tree · [Problem on LeetCode](https://leetcode.com/problems/distinct-echo-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count how many different non-empty substrings of a string can be written as some string glued to itself (`xx`). Equal substrings found at several positions count once.

## Idea

Let `lcp(i, j)` be the length of the longest common prefix of the suffixes starting at `i` and `j`. It satisfies `lcp(i, j) = lcp(i + 1, j + 1) + 1` when `text[i] == text[j]`, and 0 otherwise, so a whole row `i` can be computed from row `i + 1` in O(n).

Two questions then become O(1) lookups:

- **Is `text[i : i + 2L]` an echo?** Exactly when `lcp(i, i + L) >= L`: the first half equals the second half.
- **Is it the first time this text appears?** Let `best[p]` be the largest `lcp(q, p)` over all `q < p`. The substring of length `m` starting at `p` already occurred earlier exactly when `best[p] >= m`. Counting only first occurrences counts each distinct string once.

This avoids hashing entirely, so there are no collisions to worry about.

## Steps

1. Pass 1: compute lcp rows from `i = n - 1` down to 0 with two arrays, and for every `j > i` update `best[j] = max(best[j], lcp(i, j))`.
2. Pass 2: recompute the rows the same way. For row `i` and each half length `L` with `i + 2L <= n`, count the substring if `lcp(i, i + L) >= L` and `best[i] < 2L`.
3. Return the count.

## Complexity

- **Time:** O(n^2): two passes over all pairs `i < j`, plus O(n) half lengths per start.
- **Space:** O(n): two lcp rows and the `best` array.
