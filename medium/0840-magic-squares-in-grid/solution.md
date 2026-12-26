# 840. Magic Squares In Grid

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Matrix · [Problem on LeetCode](https://leetcode.com/problems/magic-squares-in-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the 3x3 windows of an integer grid that form a magic square: they hold each of the numbers 1 to 9 exactly once and every row, column and both diagonals have the same sum.

## Idea

The grid is at most 10x10, so checking each of the (at most 64) windows directly is enough. Two facts make the check short:

- The nine numbers 1..9 add up to 45, so each of the three rows must sum to 15.
- Adding the middle row, middle column and both diagonals counts the centre four times and every other cell once: `4 * 15 = 45 + 3 * centre`, so the centre must be 5. This is a cheap first filter.

With the centre at 5, a diagonal sums to 15 exactly when its two corners sum to 10.

## Steps

1. For each top-left corner `(r, c)` of a 3x3 window:
2. Reject unless the centre is 5.
3. Reject unless the nine values are distinct and all in `1..9`.
4. Reject unless all three rows and all three columns sum to 15 and both pairs of opposite corners sum to 10.
5. Count the windows that pass.

## Complexity

- **Time:** O(R * C), constant work per window.
- **Space:** O(1).
