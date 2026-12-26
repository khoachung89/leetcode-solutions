# 955. Delete Columns to Make Sorted II

**Difficulty:** Medium · **Tags:** Array, String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/delete-columns-to-make-sorted-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Strings of equal length are stacked as rows. Delete as few column indices as possible (from every string) so that the remaining strings are in lexicographic order.

## Idea

Read columns from left to right. For each adjacent pair of rows, remember whether the kept columns have already put them strictly in order ("settled"); a settled pair can never be broken by later columns, because the earlier differing column decides. A new column must be deleted exactly when it puts some *unsettled* pair out of order. Otherwise keeping it is always safe and can only settle more pairs, so greedily keeping it never hurts.

## Steps

1. `settled[i] = false` for each adjacent pair `(i, i + 1)`.
2. For each column: if some unsettled pair has `strs[i][col] > strs[i + 1][col]`, count a deletion and skip the column.
3. Otherwise keep it and mark `settled[i] = true` wherever `strs[i][col] < strs[i + 1][col]`.
4. Return the number of deletions.

## Complexity

- **Time:** O(n · m) for n strings of length m.
- **Space:** O(n) for the flags.
