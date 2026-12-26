# 1594. Maximum Non Negative Product in a Matrix

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/maximum-non-negative-product-in-a-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Walk from the top-left to the bottom-right cell of an integer grid, moving only right or down, and multiply the values you pass. Return the largest product that is not negative, taken modulo 10^9 + 7, or -1 if every path ends negative.

## Idea

With negative numbers, the best product at a cell can come from the *worst* product of a neighbour: multiplying a very negative number by a negative value gives a large positive one. So for every cell keep two values, the largest and the smallest product of any path reaching it. Each is computed from the two values of the cell above and the cell to the left, times the cell's own value.

Take the modulo only at the very end: comparing products after reducing them would give wrong answers. The products fit in 64 bits (at most 4^29 in absolute value), but exceed JavaScript's safe integers, so the JS/TS versions use `BigInt`.

## Steps

1. Keep one row of `hi` and `lo` values (a rolling array).
2. For the start cell, `hi = lo = grid[0][0]`.
3. For any other cell with value `v`, gather `hi * v` and `lo * v` of the cell above (if any) and of the cell to the left (if any); `hi` is the largest candidate, `lo` the smallest.
4. At the end, if `hi` of the last cell is negative return -1, otherwise return it modulo 10^9 + 7.

## Complexity

- **Time:** O(m · n).
- **Space:** O(n) for the two rolling rows.
