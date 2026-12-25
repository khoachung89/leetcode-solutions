# 3552. Grid Teleportation Traversal

**Difficulty:** Medium · **Tags:** Array, Hash Table, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/grid-teleportation-traversal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Move from the top-left cell to the bottom-right cell of a grid with walls. A step to a neighbour costs 1; standing on a letter lets you jump for free to any other cell with the same letter, but each letter's portals can be used only once over the whole trip. Return the fewest steps, or -1.

## Idea

Edges cost either 0 (teleport) or 1 (step), so 0-1 BFS gives shortest distances. The one-use rule looks like it needs the set of used letters in the state, but it does not: cells leave the deque in non-decreasing distance, so the first time any cell with letter `L` is popped is the earliest moment the letter can ever be used. Using it right then reaches every `L` cell at that distance, which is the best those cells can ever get through `L`, so a later use would never help. Mark the letter used globally the first time it fires.

## Steps

1. Group the cells of each letter.
2. Run 0-1 BFS from `(0, 0)` with `dist` initialised to infinity.
3. When a popped cell holds an unused letter, mark it used and push every cell of that letter to the front with the same distance (if that improves it).
4. Push open neighbours to the back with distance `d + 1`.
5. Return the distance when the target is popped, or -1 if the deque empties.

## Complexity

- **Time:** O(m · n): each letter fires once and every cell is relaxed a constant number of times.
- **Space:** O(m · n).
