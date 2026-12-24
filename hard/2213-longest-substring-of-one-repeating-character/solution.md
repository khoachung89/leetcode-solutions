# 2213. Longest Substring of One Repeating Character

**Difficulty:** Hard · **Tags:** Array, String, Segment Tree, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/longest-substring-of-one-repeating-character/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string receives a sequence of point updates (set position `i` to character `c`). After each update, report the length of the longest block of one repeated character in the whole string.

## Idea

Recomputing the answer after each update costs O(n), too slow for 10^5 updates. The longest run is a classic "combine two halves" quantity, which is what a segment tree is for. For a segment, keep:

- `len`: its length;
- `pre`: the longest run that starts at its left end;
- `suf`: the longest run that ends at its right end;
- `best`: the longest run anywhere inside;
- its first and last characters.

Two neighbouring segments `A` and `B` join when `A`'s last character equals `B`'s first. Then:

- `pre = A.pre + B.pre` if `A` is one single run (`A.pre == A.len`), else `A.pre`;
- `suf = B.suf + A.suf` if `B` is one single run, else `B.suf`;
- `best = max(A.best, B.best, A.suf + B.pre)` (the last term only when they join).

An update changes one leaf and recomputes its O(log n) ancestors; the root's `best` is the answer. The implementation is an iterative tree whose size is a power of two; padding leaves have length 0 and never join.

## Steps

1. Build the tree: each leaf is a run of length 1; fill parents bottom-up with the merge rule.
2. For each query, overwrite the leaf, recompute its ancestors up to the root.
3. Record `best` of the root.

## Complexity

- **Time:** O(n + k log n) for `k` queries.
- **Space:** O(n).
