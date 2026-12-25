# 598. Range Addition II

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/range-addition-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An `m x n` grid starts at zero. Each operation `[a, b]` adds one to every cell in the top-left `a x b` rectangle. After all operations, count the cells that hold the largest value.

## Idea

There is no need to build the grid. A cell's final value is the number of rectangles that contain it. Every rectangle is anchored at the top-left corner, so the cells inside *all* of them form one rectangle too: `min(a)` rows by `min(b)` columns. Those cells reach the largest possible value (the number of operations), and every other cell misses at least one operation. With no operations, the whole grid ties at zero.

## Steps

1. Start with `rows = m`, `cols = n`.
2. For each operation, `rows = min(rows, a)` and `cols = min(cols, b)`.
3. Return `rows * cols`.

## Complexity

- **Time:** O(k) for k operations.
- **Space:** O(1).
