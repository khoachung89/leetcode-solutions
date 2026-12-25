# 3853. Merge Close Characters

**Difficulty:** Medium · **Tags:** Hash Table, String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/merge-close-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two equal letters are "close" when their positions in the current string differ by at most `k`. Repeatedly delete the right letter of a close pair, always picking the pair whose left position is smallest (ties broken by the smallest right position), until no close pair is left. Return the final string.

## Idea

The string has at most 100 characters and every merge deletes one of them, so there are at most 99 merges. That is small enough to follow the rule literally: after each deletion the positions shift, so we rescan from the start.

Scanning left positions `i` in increasing order, and for each `i` the right positions `j = i+1 .. i+k` in increasing order, the first equal pair we meet is exactly the pair the rule asks for (smallest left, then smallest right).

## Steps

1. Keep the characters in a mutable list.
2. Scan `i` from left to right and `j` from `i + 1` to `min(n - 1, i + k)`.
3. At the first `j` with `chars[j] == chars[i]`, delete `chars[j]` and restart the scan.
4. When a full scan finds nothing, join and return the list.

## Complexity

- **Time:** O(n² · k) ≤ O(n³), about 10^6 steps for n = 100.
- **Space:** O(n) for the list.
