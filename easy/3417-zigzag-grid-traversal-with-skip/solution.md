# 3417. Zigzag Grid Traversal With Skip

**Difficulty:** Easy · **Tags:** Array, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/zigzag-grid-traversal-with-skip/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Walk the grid like a snake: the first row left to right, the next right to left, and so on. Along this walk keep the first cell, drop the second, keep the third, and so on, and return the kept values in walking order.

## Idea

Two independent pieces of state: the direction of the current row (even rows go right, odd rows go left) and whether the next visited cell is kept. The trap is resetting the keep/drop alternation at the start of each row; it must continue across rows, because the rule applies to the walk as a whole. One boolean that flips after every visited cell handles that.

## Steps

1. `take = true`.
2. For each row `r`, visit its cells left to right if `r` is even, right to left otherwise.
3. For each visited cell: if `take`, append it; then flip `take`.
4. Return the list.

## Complexity

- **Time:** O(m · n).
- **Space:** O(1) besides the output.
