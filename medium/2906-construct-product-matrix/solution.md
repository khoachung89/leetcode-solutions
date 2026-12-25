# 2906. Construct Product Matrix

**Difficulty:** Medium · **Tags:** Array, Matrix, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/construct-product-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a matrix of the same shape where each cell holds the product of every other cell of the input, taken modulo 12345.

## Idea

Dividing the total product by the cell is not possible: 12345 is not prime (3 * 5 * 823), so many values have no inverse, and a product can be 0 modulo 12345 while the cell is not. Instead read the grid as one flat row and use the trick from "product of array except self": the answer for a cell is (product of all cells before it) times (product of all cells after it). One backward pass stores the suffix product in each cell, one forward pass multiplies in the running prefix product.

## Steps

1. Walk the cells from last to first, keeping `suffix`: write `suffix` into the answer, then multiply `suffix` by the cell (mod 12345).
2. Walk the cells from first to last, keeping `prefix`: multiply the answer by `prefix`, then multiply `prefix` by the cell.
3. Return the answer matrix.

## Complexity

- **Time:** O(n * m), two passes.
- **Space:** O(1) beyond the output.
