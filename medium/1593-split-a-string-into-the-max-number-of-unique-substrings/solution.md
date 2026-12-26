# 1593. Split a String Into the Max Number of Unique Substrings

**Difficulty:** Medium · **Tags:** Hash Table, String, Backtracking · [Problem on LeetCode](https://leetcode.com/problems/split-a-string-into-the-max-number-of-unique-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut a short string into consecutive non-empty pieces so that no two pieces are equal, and report the largest possible number of pieces.

## Idea

The string is at most 16 characters, so trying every way to cut it (2^15 cut patterns) is affordable. Backtracking builds the split left to right: at each position try every next piece that has not been used yet, remember it in a set, recurse, then undo. A simple bound prunes a lot: if the pieces so far plus one piece per remaining character cannot beat the best answer, stop.

## Steps

1. Keep a set `used` and the best count found.
2. `dfs(start, count)`: if `count + (n - start) <= best`, return (pruning).
3. If `start == n`, the split is complete: record `count` as the new best.
4. Otherwise, for each `end` after `start`, if `s[start:end]` is unused, add it, call `dfs(end, count + 1)`, and remove it.

## Complexity

- **Time:** O(2^n · n) in the worst case (every cut pattern, each piece built in O(n)); pruning makes it much faster in practice.
- **Space:** O(n) recursion depth plus the pieces in the set.
