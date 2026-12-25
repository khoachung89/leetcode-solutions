# 3365. Rearrange K Substrings to Form Target String

**Difficulty:** Medium · **Tags:** Hash Table, String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/rearrange-k-substrings-to-form-target-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut `s` into `k` pieces of equal length, reorder the pieces freely and join them. Can the result be `t`?

## Idea

Reordering pieces cannot change any piece, so the result is `t` exactly when `t`, cut into the same `k` equal pieces, consists of the same pieces with the same multiplicities. Compare the two multisets of chunks with a hash map.

## Steps

1. `m = len(s) / k`.
2. Count each chunk `s[i : i + m]` for `i = 0, m, 2m, ...`.
3. For each chunk of `t`, decrease its count; fail if it is not available.
4. Return true.

## Complexity

- **Time:** O(n) hashing work in total.
- **Space:** O(n).
