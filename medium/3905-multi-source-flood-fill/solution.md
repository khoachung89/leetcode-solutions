# 3905. Multi Source Flood Fill

**Difficulty:** Medium · **Tags:** Array, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/multi-source-flood-fill/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Some cells of an `n x m` grid start with a colour. Every step, each coloured cell paints its uncoloured side neighbours, all at once; a cell reached by several colours in the same step keeps the largest one. Return the grid once nothing changes.

## Idea
The spreading is exactly a breadth-first search started from all sources at once: a cell gets painted at the step equal to its distance to the nearest source. The only extra rule is the tie at equal distance. If the queue is seeded with the sources sorted by decreasing colour, every BFS level stays sorted by decreasing colour too (children are appended in their parents' order and inherit their colour). So the first colour that reaches a cell is the largest among those arriving in that step, and it can be painted immediately.

## Steps
1. Sort the sources by colour, largest first, paint them and push them into a queue.
2. Pop a cell; for each of its four neighbours that is still `0`, paint it with the cell's colour and push it.
3. When the queue is empty, return the grid.

## Complexity
- **Time:** O(n·m + s log s) for `s` sources.
- **Space:** O(n·m) for the grid and the queue.
