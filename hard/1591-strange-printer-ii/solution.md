# 1591. Strange Printer II

**Difficulty:** Hard · **Tags:** Array, Graph Theory, Topological Sort, Matrix, Directed Acyclic Graph · [Problem on LeetCode](https://leetcode.com/problems/strange-printer-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A printer paints one solid rectangle of one colour at a time, later layers covering earlier ones, and each colour may be used only once. Decide whether a given grid of colours can be the final picture.

## Idea

If a colour is used, its single rectangle must cover at least every cell where it shows, so take its rectangle to be the bounding box of its cells (a larger one only adds constraints). Any cell inside that box that shows a different colour `b` means `b` was printed later, giving an edge `a -> b`. The picture is possible exactly when these "printed before" edges contain no cycle, which a topological sort detects.

## Steps

1. For each colour, record the smallest and largest row and column where it appears.
2. For each colour `a`, scan its bounding box; for every other colour `b` seen there, add the edge `a -> b` once and bump `b`'s in-degree.
3. Run Kahn's algorithm: repeatedly take a colour with in-degree 0 and remove its outgoing edges.
4. Return true iff every colour was taken (no cycle remained).

Example of a failure: in `[[1,2],[2,1]]` both boxes are the whole grid, so `1 -> 2` and `2 -> 1` form a cycle.

## Complexity

- **Time:** O(C · m · n), where C ≤ 60 is the number of colours: each box scan is at most the whole grid.
- **Space:** O(C²) for the edges.
