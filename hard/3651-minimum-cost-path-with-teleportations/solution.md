# 3651. Minimum Cost Path with Teleportations

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-path-with-teleportations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Move from the top-left to the bottom-right cell of a grid by steps right or down, paying the value of the cell entered. Up to `k` times you may jump for free to any cell whose value is not larger than the current cell's. Return the minimum cost.

## Idea

Process in rounds by the number of jumps used. Let `dp_t` be the cheapest cost to stand on each cell using at most `t` jumps. A jump into cell `c` comes from any cell with value `>= grid[c]`, so the best landing cost is the minimum of `dp_{t-1}` over all cells with value at least `grid[c]`. Sorting the cells by value in decreasing order turns that into a running minimum (cells with equal value share one). After the landing costs are known, normal right/down moves are a simple row-major DP that may start from either a landing or a walk. `k + 1` rounds of O(mn) each, plus one sort.

## Steps

1. Sort all cells by value, largest first.
2. Round 0: walking-only DP from `(0,0)` with cost 0 at the start.
3. For each next round, sweep the sorted cells keeping the minimum of the previous round's costs over groups of equal or larger value; that minimum is the landing cost of each cell in the group.
4. Then run the walking DP again, where every cell may also start from its landing cost.
5. After `k` rounds return the bottom-right value.

## Complexity

- **Time:** O(mn log(mn) + k mn).
- **Space:** O(mn).
