# 1598. Crawler Log Folder

**Difficulty:** Easy · **Tags:** Array, String, Stack · [Problem on LeetCode](https://leetcode.com/problems/crawler-log-folder/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A list of folder moves starts in the main folder: going into a child folder, going up to the parent (staying put if already at the top), or staying in place. After all moves, report how many "go up" moves would bring us back to the main folder.

## Idea

The answer is just the current depth below the main folder. The path is a stack of folder names, but we never need the names, only the stack's size, so a counter is enough: entering a child adds one, going up subtracts one but never below zero, and staying does nothing.

## Steps

1. Set `depth = 0`.
2. For each move: `"../"` sets `depth = max(0, depth - 1)`; `"./"` does nothing; anything else adds one.
3. Return `depth`.

## Complexity

- **Time:** O(n) over the moves.
- **Space:** O(1).
