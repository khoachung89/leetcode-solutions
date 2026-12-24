# 960. Delete Columns to Make Sorted III

**Difficulty:** Hard · **Tags:** Array, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/delete-columns-to-make-sorted-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Several strings of equal length are given. Remove the same set of column positions from all of them so that each remaining string reads in non-decreasing order on its own, removing as few columns as possible.

## Idea

Turn it around: choose the most columns to **keep**. A kept list of columns `c1 < c2 < ... < ck` works when each consecutive pair `ci, ci+1` is non-decreasing in every row. So column `i` may come right before column `j` (with `i < j`) exactly when `row[i] <= row[j]` for every row. That is a longest increasing subsequence where "increasing" means "not smaller in every row at once". The answer is the number of columns minus the length of the longest such chain.

## Steps

1. Let `m` be the string length and `best[j] = 1` for every column.
2. For each `j` and each `i < j`, if every row has `row[i] <= row[j]`, set `best[j] = max(best[j], best[i] + 1)`.
3. Return `m - max(best)`.

## Complexity

- **Time:** O(m² · n) for `m` columns and `n` strings.
- **Space:** O(m) for `best`.
