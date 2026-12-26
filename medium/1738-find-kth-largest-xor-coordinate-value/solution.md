# 1738. Find Kth Largest XOR Coordinate Value

**Difficulty:** Medium · **Tags:** Array, Divide and Conquer, Bit Manipulation, Sorting, Heap (Priority Queue), Matrix, Prefix Sum, Quickselect · [Problem on LeetCode](https://leetcode.com/problems/find-kth-largest-xor-coordinate-value/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The value of a cell is the XOR of every matrix entry in the rectangle from the top-left corner down to that cell. Return the `k`-th largest of these values over all cells (counting repeats).

## Idea

This is a 2D prefix sum with XOR instead of addition. XOR is its own inverse, so the inclusion-exclusion formula works unchanged: the value at `(i, j)` is the value above XOR the value to the left XOR the value diagonally above-left (which was counted twice, so it cancels out once more) XOR the cell itself. Once all `m * n` values are known, picking the `k`-th largest is a sort (or a heap of size `k`, or quickselect).

## Steps

1. Make a `(m + 1) x (n + 1)` table `pre` of zeros, so the first row and column need no special case.
2. For each cell, `pre[i+1][j+1] = pre[i][j+1] ^ pre[i+1][j] ^ pre[i][j] ^ matrix[i][j]`; collect it.
3. Sort the collected values in descending order and return the one at index `k - 1`.

## Complexity

- **Time:** O(mn log(mn)) for the sort; the prefix table itself is O(mn). A min-heap of size `k` gives O(mn log k).
- **Space:** O(mn) for the table and the values.
