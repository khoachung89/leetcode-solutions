# 2643. Row With Maximum Ones

**Difficulty:** Easy · **Tags:** Array, Matrix · [Problem on LeetCode](https://leetcode.com/problems/row-with-maximum-ones/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a 0/1 matrix, find the row holding the most ones and return its index together with that count; when several rows tie, the lowest index wins.

## Idea

The number of ones in a row is the sum of the row. Scan the rows in order and replace the best only on a strictly larger count, so ties keep the earlier row automatically.

## Steps

1. Start with `bestRow = 0`, `bestCount = -1` (so even an all-zero first row is taken).
2. For each row `i`, compute `ones = sum(row)`; if `ones > bestCount`, store `i` and `ones`.
3. Return `[bestRow, bestCount]`.

## Complexity

- **Time:** O(m · n).
- **Space:** O(1).
