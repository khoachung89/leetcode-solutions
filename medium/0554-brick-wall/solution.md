# 554. Brick Wall

**Difficulty:** Medium · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/brick-wall/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A wall is made of rows of bricks of equal total width. Draw one vertical line from top to bottom (not along the outer sides) that cuts through as few bricks as possible, and return that number.

## Idea

A line passes a row without cutting a brick exactly when it runs along an edge between two bricks of that row. So instead of counting cut bricks, count, for each horizontal position, how many rows have an edge there. The best line goes through the most common edge position, and it crosses bricks in all the other rows.

## Steps

1. For each row, walk its bricks except the last, keeping a running width `pos`. Each `pos` is an inner edge; add one to `edges[pos]`.
2. Track the largest count `best`.
3. Return `rows - best` (if no row has an inner edge, `best` is 0 and the line cuts every row).

## Complexity

- **Time:** O(total number of bricks).
- **Space:** O(number of distinct edge positions).
