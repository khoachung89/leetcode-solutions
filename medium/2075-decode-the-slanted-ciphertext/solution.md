# 2075. Decode the Slanted Ciphertext

**Difficulty:** Medium · **Tags:** String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/decode-the-slanted-ciphertext/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A message was written diagonally (down and to the right) into a matrix with a known number of rows, gaps were padded with spaces, and the matrix was then read row by row. Given that row-by-row text and the row count, recover the original message, which never ends with a space.

## Idea

The column count is simply `length / rows`, so the matrix is fully known. The message was laid out along diagonals that each start in row 0, one after another from column 0 to the right. Reading those diagonals in the same order gives the message back, followed by padding spaces that we strip from the end.

## Steps

1. `cols = len(encodedText) / rows`; cell `(r, c)` is `encodedText[r * cols + c]`.
2. For each starting column `start` from `0` to `cols - 1`, walk `(0, start), (1, start + 1), ...` while inside the matrix, appending each character.
3. Remove trailing spaces from the result and return it.

Only trailing spaces are removed: the message itself may contain spaces, even at its start.

## Complexity

- **Time:** O(n), every cell is read at most once.
- **Space:** O(n) for the output.
