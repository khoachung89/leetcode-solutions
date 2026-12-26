# 1079. Letter Tile Possibilities

**Difficulty:** Medium · **Tags:** Hash Table, String, Backtracking, Counting · [Problem on LeetCode](https://leetcode.com/problems/letter-tile-possibilities/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each tile carries an uppercase letter, and tiles may share letters. Count the distinct non-empty strings you can spell by laying out some of the tiles in a row.

## Idea

Duplicate tiles are what makes naive enumeration overcount: swapping two `A` tiles gives the same string. Work with letter **counts** instead of individual tiles. Build strings one position at a time; at each position try each *distinct* letter that still has tiles left. Every choice gives one new distinct string (the current prefix), and the recursion then counts all its extensions. Because we branch on letters, not tiles, each distinct string is produced exactly once.

## Steps

1. Count how many tiles carry each letter.
2. `dfs()`: for every letter with a positive count, take one tile (decrement), add `1 + dfs()`, then put the tile back.
3. The answer is `dfs()` from the full counts.

## Complexity

- **Time:** O(number of distinct sequences × 26), at most about 13,700 sequences for 7 tiles.
- **Space:** O(n) recursion depth plus the 26 counters.
