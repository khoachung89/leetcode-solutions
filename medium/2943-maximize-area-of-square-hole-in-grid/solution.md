# 2943. Maximize Area of Square Hole in Grid

**Difficulty:** Medium · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximize-area-of-square-hole-in-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A grid of unit cells is drawn by horizontal and vertical bars. Some listed bars may be removed (any subset of them); the others stay. Return the area of the largest square opening we can create.

## Idea

The two directions are independent. In one direction, removing `k` bars that sit next to each other merges `k + 1` unit cells into one gap; removing bars that are not adjacent creates separate gaps that do not add up. So the widest gap in a direction is one more than the longest run of consecutive numbers among its removable bars. A square needs the same size both ways, so its side is the smaller of the two widest gaps.

## Steps

1. Sort `hBars` and find the longest run of consecutive values `Lh`; the same for `vBars` gives `Lv`.
2. `side = min(Lh, Lv) + 1`.
3. Return `side * side`.

## Complexity

- **Time:** O(h log h + v log v) for sorting.
- **Space:** O(h + v) for the sorted copies.
