# 131. Palindrome Partitioning

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Backtracking · [Problem on LeetCode](https://leetcode.com/problems/palindrome-partitioning/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut a string into consecutive pieces so that every piece reads the same in both directions, and list every way of doing so (in any order).

## Idea

All partitions have to be listed, so this is an enumeration: backtracking. Standing at position `start`, the next piece is `s[start..end]` for some `end`; try every `end` whose piece is a palindrome, recurse from `end + 1`, then undo. Reaching the end of the string means the pieces collected so far form one valid partition.

The same substring gets checked many times across branches, so precompute a table first: `pal[i][j]` is true when `s[i] == s[j]` and the inside `s[i+1..j-1]` is a palindrome (or has length 0 or 1). Filling `i` from right to left makes the inner entry available when it is needed. After that, each check in the search is O(1).

## Steps

1. Build `pal[i][j]` for all `i <= j`, with `i` going from `n - 1` down to 0.
2. `cut(start)`: if `start == n`, save a copy of the current pieces.
3. Otherwise, for every `end` from `start` to `n - 1` with `pal[start][end]`: add `s[start..end]`, call `cut(end + 1)`, remove it.
4. Call `cut(0)` and return the saved partitions.

## Complexity

- **Time:** O(n * 2^n) in the worst case (a string of one repeated letter has 2^(n-1) partitions, each copied in O(n)); the table costs O(n^2).
- **Space:** O(n^2) for the table and O(n) for the recursion, besides the output.
