# 1813. Sentence Similarity III

**Difficulty:** Medium · **Tags:** Array, Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/sentence-similarity-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two sentences of space-separated words are similar when one of them can be turned into the other by inserting a single (possibly empty) block of consecutive words somewhere. Decide whether two given sentences are similar.

## Idea

Inserting one block into the shorter sentence `a` means `a` must equal a prefix of `b` followed by a suffix of `b`, with the inserted block in between. So match words greedily from the front and from the back. Taking the longest common prefix first is safe: if any split works, the greedy prefix covers at least as much. The sentences are similar exactly when the prefix and suffix matches together cover every word of `a` (the suffix count is capped so the two matches never overlap inside `a`).

## Steps

1. Split both sentences into words and let `a` be the shorter list.
2. Advance `i` while `a[i] == b[i]`.
3. Advance `j` while `j < len(a) - i` and the `j`-th words from the end match.
4. Return `i + j == len(a)`.

## Complexity

- **Time:** O(L), the total length of the sentences.
- **Space:** O(L) for the word lists.
