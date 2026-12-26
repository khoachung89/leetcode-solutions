# 2245. Maximum Trailing Zeros in a Cornered Path

**Difficulty:** Medium · **Tags:** Array, Matrix, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-trailing-zeros-in-a-cornered-path/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a grid of positive integers, a cornered path runs in a straight line (horizontal or vertical) and may turn once by 90 degrees, never revisiting a cell. Find the largest number of trailing zeros that the product of a cornered path's cells can have.

## Idea

The trailing zeros of a product equal `min(total factors of 2, total factors of 5)`, so each cell only matters through two small counts, and sums replace products.

Since all numbers are positive, a longer path never has fewer factors, so the best path always stretches each arm to the grid's border. A best path is then determined by its corner cell and its two directions: one horizontal arm (left or right) and one vertical arm (up or down). A straight path is covered too, because extending it with the other arm cannot hurt. With prefix sums along every row and column, each arm's 2-count and 5-count is a subtraction, so all 4 shapes at all `m * n` corners cost O(1) each. Count the corner once: include it in the horizontal arm and exclude it from the vertical one.

## Steps

1. For every cell, count its factors of 2 and of 5.
2. Build row prefix sums and column prefix sums of both counts.
3. For every cell `(i, j)`:
   - horizontal arm left (columns `0..j`) or right (`j..n-1`), corner included;
   - vertical arm up (rows `0..i-1`) or down (`i+1..m-1`), corner excluded;
   - for each of the 4 pairs, the answer candidate is `min(twos, fives)`.
4. Return the largest candidate.

## Complexity

- **Time:** O(m * n * log(max value)) to factor the cells, then O(m * n) for the rest.
- **Space:** O(m * n) for the counts and prefix sums.
