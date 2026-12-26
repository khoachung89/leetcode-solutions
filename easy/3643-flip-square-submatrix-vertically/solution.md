# 3643. Flip Square Submatrix Vertically

**Difficulty:** Easy · **Tags:** Array, Two Pointers, Matrix · [Problem on LeetCode](https://leetcode.com/problems/flip-square-submatrix-vertically/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Reverse the order of the rows of a `k x k` square inside the grid, whose top-left corner is given, and return the grid.

## Idea

Flipping vertically means row `x` swaps with row `x+k-1`, row `x+1` with row `x+k-2`, and so on, but only inside columns `y..y+k-1`. Two pointers moving toward each other over the rows do it in place.

## Steps

1. Set `top = x`, `bottom = x + k - 1`.
2. While `top < bottom`, swap `grid[top][c]` and `grid[bottom][c]` for every `c` in `y..y+k-1`, then move both pointers inward.
3. Return the grid.

## Complexity

- **Time:** O(k^2).
- **Space:** O(1).
