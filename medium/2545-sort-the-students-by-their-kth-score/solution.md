# 2545. Sort the Students by Their Kth Score

**Difficulty:** Medium · **Tags:** Array, Sorting, Matrix · [Problem on LeetCode](https://leetcode.com/problems/sort-the-students-by-their-kth-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each row of a matrix holds one student's marks in several exams. Reorder the rows so that the marks in exam `k` go from highest to lowest.

## Idea

The rows move as whole units; only the value in column `k` decides their order. That is exactly a sort with a custom key: compare two rows by `row[k]`, larger first. All the values are distinct, so ties never arise and stability does not matter.

## Steps

1. Sort the rows with the key `row[k]` in descending order.
2. Return the sorted rows.

## Complexity

- **Time:** O(m log m) comparisons for `m` rows (each comparison is O(1)).
- **Space:** O(m) for the sorted list of row references.
