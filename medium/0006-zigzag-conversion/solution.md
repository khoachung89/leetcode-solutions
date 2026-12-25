# 6. Zigzag Conversion

**Difficulty:** Medium · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/zigzag-conversion/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write the characters of a string down and up across a given number of rows in a zigzag, then return the rows read left to right, top row first.

## Idea

We do not need to draw the grid. Each character only needs to know which row it lands on, and the row index simply moves `0, 1, ..., numRows-1, numRows-2, ..., 1, 0, 1, ...`. Walk the string, append each character to its row's buffer, and flip direction whenever we touch the top or bottom row. Joining the buffers gives the answer.

## Steps

1. If `numRows == 1` or the string is no longer than `numRows`, the zigzag is the string itself: return it.
2. Create `numRows` empty buffers, `row = 0`, `step = +1`.
3. For each character: append it to `rows[row]`; if `row` is 0 set `step = +1`, if it is the last row set `step = -1`; then `row += step`.
4. Concatenate the buffers in order.

The `numRows == 1` guard is essential: with one row the direction would flip every step and `row` would leave the range.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the row buffers.
