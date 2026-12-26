# 1895. Largest Magic Square

**Difficulty:** Medium · **Tags:** Array, Matrix, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/largest-magic-square/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In an integer grid, find the side length of the biggest square block whose rows, columns and both diagonals all add up to the same value. A single cell always qualifies, so the answer is at least 1.

## Idea

Checking a k x k square directly costs O(k^2). With prefix sums along every row and every column, each row or column sum of the square costs O(1), so a full check is O(k) (the two diagonals are summed directly in O(k)). Trying sizes from the largest down lets us stop at the first square that works.

## Steps

1. Build `row[i][j]` (sum of the first `j` cells of row `i`) and `col[i][j]` (sum of the first `i` cells of column `j`).
2. For `k` from `min(m, n)` down to 2, and for every top-left corner `(r, c)` where a k x k square fits:
   - take the first row's sum as the target;
   - compare every other row sum and every column sum of the square with it;
   - sum both diagonals and compare.
   Return `k` at the first square that passes.
3. If nothing passes, return 1.

## Complexity

- **Time:** O(m · n · min(m, n)^2): O(m · n · min(m, n)) squares of all sizes, each checked in O(k).
- **Space:** O(m · n) for the prefix sums.
