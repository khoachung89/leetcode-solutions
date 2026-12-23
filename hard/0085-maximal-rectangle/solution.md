# 85. Maximal Rectangle

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Stack, Matrix, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/maximal-rectangle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A grid holds the characters `"0"` and `"1"`. Find the area of the largest axis-aligned rectangle made only of `"1"` cells.

## Idea

Fix the **bottom row** of the rectangle. For every column, count how many consecutive `"1"`s end at that row (going upwards). These counts form a histogram, and the best rectangle whose bottom edge sits on this row is exactly the largest rectangle in that histogram, which [84. Largest Rectangle in Histogram](../0084-largest-rectangle-in-histogram/solution.md) solves in linear time with a monotonic stack.

The heights are easy to keep up to date row by row (a small dynamic-programming step):

- `heights[c] = heights[c] + 1` if the cell is `"1"`,
- `heights[c] = 0` if it is `"0"`.

```
grid            heights after each row      best in histogram
1 0 1 0 0       1 0 1 0 0                   1
1 0 1 1 1       2 0 2 1 1                   3
1 1 1 1 1       3 1 3 2 2                   6   <- answer
1 0 0 1 0       4 0 0 3 0                   4
```

## Steps

1. `heights = [0] * cols`, `best = 0`.
2. For each row: update `heights` as above, then `best = max(best, largestRectangleArea(heights))`.
3. Return `best`.

`largestRectangleArea` pushes indices on an increasing stack; when a bar is popped, its width runs from just after the new stack top to just before the current index (see problem 84).

## Complexity

- **Time:** O(rows · cols): each row costs O(cols) to update plus O(cols) for the stack pass.
- **Space:** O(cols) for the heights and the stack.
