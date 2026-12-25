# 4016. Maximum Area of Two Non-Overlapping Square Submatrices

**Difficulty:** Medium · **Tags:** Array, Binary Search, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/maximum-area-of-two-non-overlapping-square-submatrices/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
In a 0/1 matrix, pick two all-ones squares of the same side that share no cell; return the largest possible area of one of them, or 0.

## Idea
Two side-`k` squares can be shrunk to two disjoint side-`(k-1)` squares, so the feasible sides form a prefix and we want the largest one.

Two squares of side `k` with corners (any fixed corner, say bottom-right) at `(r1, c1)` and `(r2, c2)` are disjoint exactly when `|r1 - r2| >= k` or `|c1 - c2| >= k`. So a pair exists exactly when, among all corners that fit a side-`k` square, the rows span at least `k` or the columns span at least `k`: only the bounding box of the corners matters.

The classic maximal-square DP gives, for every cell, the largest all-ones square ending there; that cell is a valid corner for every smaller side too. Record the min/max row and column per exact largest side, then sweep the sides from large to small keeping running extremes (suffix min/max). The first side whose bounding box is wide or tall enough is the answer.

## Steps
1. Run the maximal-square DP; for each cell with value `s`, update min/max row and column for side `s`.
2. For `k` from `min(m, n)` down to 1, fold side `k`'s extremes into running ones.
3. If the running rows or columns span at least `k`, return `k * k`.
4. Return 0.

## Complexity
- **Time:** O(m * n).
- **Space:** O(n + min(m, n)).
