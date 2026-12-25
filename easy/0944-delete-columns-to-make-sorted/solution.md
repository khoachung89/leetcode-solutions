# 944. Delete Columns to Make Sorted

**Difficulty:** Easy · **Tags:** Array, String, Longest Increasing Subsequence · [Problem on LeetCode](https://leetcode.com/problems/delete-columns-to-make-sorted/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Several strings of equal length are stacked as rows of a grid of letters. Count the columns that are not in non-decreasing order from top to bottom (those are the columns that would have to be removed).

## Idea

Each column is judged on its own: deleting one column never changes whether another column is sorted. So scan each column top to bottom and count it as soon as some letter is smaller than the one above it.

## Steps

1. For each column index `c`:
2. Compare `strs[r][c]` with `strs[r - 1][c]` for every row `r >= 1`.
3. At the first drop, count the column and move on to the next one.
4. Return the count.

## Complexity

- **Time:** O(n · m) for n strings of length m.
- **Space:** O(1).
