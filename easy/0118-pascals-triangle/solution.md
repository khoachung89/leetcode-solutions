# 118. Pascal's Triangle

**Difficulty:** Easy · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/pascals-triangle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Produce the first `numRows` rows of Pascal's triangle, each row as a list of integers.

## Idea

Every row starts and ends with 1, and every value in between is the sum of the two values diagonally above it in the previous row. So row `i` depends only on row `i - 1`: build the rows one after another, which is the simplest form of bottom-up dynamic programming.

Row `i` has `i + 1` entries, and its inner entries are the binomial coefficients C(i, j). With at most 30 rows the largest value is C(29, 14) = 77,558,760, well within 32-bit range.

## Steps

1. Start with the first row `[1]`.
2. For each next row, create a list of `len(prev) + 1` ones.
3. For each inner position `j` (1 to `len(prev) - 1`), set it to `prev[j-1] + prev[j]`.
4. Append the row and repeat until there are `numRows` rows.

## Complexity

- **Time:** O(numRows²), one addition per entry.
- **Space:** O(numRows²) for the output; no extra memory beyond it.
