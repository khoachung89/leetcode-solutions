# 1253. Reconstruct a 2-Row Binary Matrix

**Difficulty:** Medium · **Tags:** Array, Greedy, Matrix · [Problem on LeetCode](https://leetcode.com/problems/reconstruct-a-2-row-binary-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a two-row matrix of 0s and 1s whose top row sums to `upper`, bottom row sums to `lower`, and whose column `j` sums to `colsum[j]`. Return any such matrix, or an empty one if it cannot exist.

## Idea

Columns with sum 0 and sum 2 are forced: all zeros, or a 1 in both rows. Only the columns with sum 1 involve a choice, and for them the position does not matter, only how many go to the top row. After the 2-columns, the top row still needs `upper - twos` ones and the bottom row `lower - twos`. A matrix exists exactly when both of these are non-negative and they add up to the number of 1-columns. Then give the first `upper - twos` of the 1-columns to the top row and the rest to the bottom row.

## Steps

1. Count `twos` and `ones` in `colsum`.
2. Let `up = upper - twos` and `lo = lower - twos`. If either is negative or `up + lo != ones`, return `[]`.
3. Fill the matrix: a 2-column gets 1 in both rows; a 1-column goes to the top row while `up > 0` (decrementing it), otherwise to the bottom row.

## Complexity

- **Time:** O(n) for the counts and the fill.
- **Space:** O(1) besides the answer.
