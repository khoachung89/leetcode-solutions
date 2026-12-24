# 1263. Minimum Moves to Move a Box to Their Target Location

**Difficulty:** Hard · **Tags:** Array, Breadth-First Search, Heap (Priority Queue), Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-moves-to-move-a-box-to-their-target-location/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On a grid with walls, a player can walk to free cells and can push a box by stepping into it (the box moves one cell the same way, if that cell is free). Find the fewest pushes needed to get the box onto the target, or `-1` if impossible.

## Idea

The box position alone is not a full state: whether a push is possible depends on which side of the box the player can stand on. So the state is the pair (box cell, player cell). Moving the player costs nothing and pushing costs one, which makes this a shortest path with edge weights 0 and 1, solved by a 0-1 BFS. Here it is written as BFS by layers: the current layer (all states with `pushes` pushes) keeps growing while the player walks, and every push goes into the next layer. A state is finalized the first time it is popped.

## Steps

1. Find the player, box and target cells; encode a state as `box * cells + player`.
2. Start a layer with the initial state and `pushes = 0`.
3. Pop states from the layer, skipping ones already seen. If the box is on the target, return `pushes`.
4. For each direction: if the next cell is free and not the box, add the walk to the current layer; if it is the box and the cell beyond is free, add the push to the next layer.
5. When a layer is exhausted, move to the next one with `pushes + 1`. If no layer is left, return `-1`.

## Complexity

- **Time:** O((m * n)^2): each (box, player) pair is processed once with 4 moves.
- **Space:** O((m * n)^2) for the visited array (160,000 entries for a 20 x 20 grid).
