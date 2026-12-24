# 3455. Shortest Matching Substring

**Difficulty:** Hard · **Tags:** Two Pointers, String, Binary Search, String Matching · [Problem on LeetCode](https://leetcode.com/problems/shortest-matching-substring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The pattern contains exactly two `*` wildcards, each matching any (possibly empty) run of characters. Return the length of the shortest substring of `s` that matches the whole pattern, or `-1` if none does. An empty substring is allowed.

## Idea

Split the pattern at the stars into three fixed pieces `a * b * c`. A match is: an occurrence of `a`, then (not overlapping, further right) an occurrence of `b`, then an occurrence of `c`. For a fixed occurrence of the middle piece `b` starting at `j`, the best choice is the **latest** `a` that ends at or before `j` and the **earliest** `c` that starts at or after `j + |b|`. Both of these move only to the right as `j` grows, so two pointers over the sorted occurrence lists find every candidate in linear time.

Occurrences of each piece come from the KMP prefix function on `piece + '#' + s`. An empty piece occurs at every index `0..n`.

## Steps

1. Split `p` into `a`, `b`, `c`.
2. Find the sorted start positions `A`, `B`, `C` of each piece in `s` (all of `0..n` for an empty piece).
3. For each `j` in `B`: advance the `A` pointer while the next `a` still ends by `j`; advance the `C` pointer past starts before `j + |b|`.
4. If both exist, the candidate length is `C[ic] + |c| - A[ia]`; keep the minimum.
5. Return the minimum, or `-1`.

## Complexity

- **Time:** O(n + m), three KMP passes and one two-pointer sweep.
- **Space:** O(n + m).
