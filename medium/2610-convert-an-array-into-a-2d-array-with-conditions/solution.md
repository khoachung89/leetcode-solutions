# 2610. Convert an Array Into a 2D Array With Conditions

**Difficulty:** Medium · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/convert-an-array-into-a-2d-array-with-conditions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split every element of an integer array into rows so that no row contains the same value twice, and use as few rows as possible. Any arrangement with the minimum number of rows is accepted.

## Idea

A value that appears `c` times needs `c` different rows, so the answer has at least `max(c)` rows. That many rows is also enough: send the first copy of every value to row 0, the second copy to row 1, and so on. Two copies of the same value always get different row numbers, so no row repeats a value, and the number of rows created is exactly the highest count.

We do not even need to count first. While scanning, remember how many copies of each value we have already placed; that number is the row for the next copy. A new row is opened only when a value reaches a count no other value has reached yet.

## Steps

1. Keep a map `count` from value to copies placed so far, and an empty list of rows.
2. For each `x`, let `k = count[x]` (0 if unseen). If `k` equals the number of rows, append an empty row.
3. Append `x` to row `k` and set `count[x] = k + 1`.
4. Return the rows.

## Complexity

- **Time:** O(n), one pass with O(1) average map operations.
- **Space:** O(n) for the map and the output.
