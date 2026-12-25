# 119. Pascal's Triangle II

**Difficulty:** Easy · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/pascals-triangle-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return only one row of Pascal's triangle, the one with the given 0-based index, ideally using memory proportional to that row alone.

## Idea

Problem 118 builds each row from the previous one, so we only ever need one previous row. We can go further and keep a **single** array that turns into the next row in place:

- the new value at position `j` is `old[j-1] + old[j]`;
- if we update left to right, `row[j-1]` has already been overwritten when `row[j]` reads it;
- updating **right to left** reads `row[j-1]` before it changes, so `row[j] += row[j-1]` is correct.

Start with an array of `rowIndex + 1` ones; the two ends stay 1 forever, so only the inner positions of each intermediate row need updating. The largest value, C(33, 16) = 1,166,803,110, still fits in a 32-bit signed integer.

(A direct formula also works: `C(k, j) = C(k, j-1) · (k - j + 1) / j`, but it needs 64-bit intermediates.)

## Steps

1. Create `row` with `rowIndex + 1` ones.
2. For `i` from 2 to `rowIndex`, loop `j` from `i - 1` down to 1 and do `row[j] += row[j-1]`.
3. Return `row`.

## Complexity

- **Time:** O(rowIndex²).
- **Space:** O(rowIndex), just the returned row.
