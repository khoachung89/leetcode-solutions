# 1745. Palindrome Partitioning IV

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/palindrome-partitioning-iv/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a string can be cut into exactly three non-empty pieces that are each a palindrome.

## Idea

Three pieces means two cut points, so there are only O(n^2) ways to cut. The cost is in checking whether each piece is a palindrome. Precompute `pal[i][j]` ("is `s[i..j]` a palindrome?") once with the classic interval DP: `s[i..j]` is a palindrome when its end characters match and the inside `s[i+1..j-1]` is a palindrome (or has length 0 or 1). After that every check is O(1), and we simply try every pair of cuts.

## Steps

1. Fill `pal` for `i` from `n - 1` down to 0 and `j` from `i` up, so `pal[i+1][j-1]` is already known.
2. For each first cut `i` (first piece `s[0..i-1]`) with `pal[0][i-1]` true:
3. try every second cut `j` from `i` to `n - 2`, and return true if `pal[i][j]` and `pal[j+1][n-1]` both hold.
4. If no pair works, return false.

## Complexity

- **Time:** O(n^2) to fill the table and O(n^2) to try the cuts.
- **Space:** O(n^2) for the table.
