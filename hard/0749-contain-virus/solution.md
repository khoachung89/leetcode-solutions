# 749. Contain Virus

**Difficulty:** Hard · **Tags:** Array, Depth-First Search, Breadth-First Search, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/contain-virus/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A virus spreads every night from infected cells to their four neighbours. Every day you may wall off one connected infected region, always the one threatening the most healthy cells; walls are placed on the edges between that region and healthy cells. Simulate until nothing can spread and return the total number of walls built.

## Idea

The rules fully decide every move, so this is a careful simulation rather than an optimisation. Each day: find all infected regions with a flood fill; for each, record the set of distinct healthy cells it threatens (to choose the region) and the number of infected-healthy edges (the walls it would need). These two numbers differ, because one healthy cell can touch a region on several sides. Quarantine the chosen region by marking its cells with a third value so they never count again, then let every other region infect the cells it threatens.

## Steps

1. Loop: flood fill every cell equal to 1 into regions. For each region collect `threat` (a set of healthy cells) and `need` (count of each infected-to-healthy edge).
2. If there is no region, or the biggest threat set is empty, stop.
3. Add the `need` of the region with the largest threat set to the answer and mark its cells as 2.
4. Turn every cell in the other regions' threat sets into 1, then repeat.

## Complexity

- **Time:** O((m * n)^2) in the worst case: each round is a full scan of the grid, and every round quarantines at least one region.
- **Space:** O(m * n) for the visited marks and the threat sets.
