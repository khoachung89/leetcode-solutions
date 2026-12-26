# 833. Find And Replace in String

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/find-and-replace-in-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Apply a batch of replacement operations to a string at the same time. Operation `k` says: if the original string has `sources[k]` starting at `indices[k]`, replace it with `targets[k]`. Operations that match never overlap, and the indices may come in any order.

## Idea

All matches are judged against the original string, so doing the replacements one by one would shift later positions. Instead, first record for each position which operation (if any) matches there. Then build the answer in a single left-to-right scan: at a marked position, write the target and jump past the source; elsewhere copy one character. Indexing by position removes the need to sort the operations.

## Steps

1. Make `match` of length `n` filled with `-1`.
2. For each operation `k`, if `s` starts with `sources[k]` at `indices[k]`, set `match[indices[k]] = k`.
3. Scan `i` from 0: if `match[i] = k`, append `targets[k]` and add `len(sources[k])` to `i`; otherwise append `s[i]` and step by one.
4. Join the pieces.

## Complexity

- **Time:** O(n + total length of sources and targets).
- **Space:** O(n) for the marks and the result.
