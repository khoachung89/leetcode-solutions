# 3568. Minimum Moves to Clean the Classroom

**Difficulty:** Medium · **Tags:** Array, Hash Table, Bit Manipulation, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-moves-to-clean-the-classroom/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A grid holds a start cell, at most ten pieces of litter, obstacles and energy-reset cells. Every step costs one unit of energy, stepping onto a reset cell refills it, and you cannot move with zero energy. Return the fewest steps that pick up all the litter, or -1.

## Idea

The position alone is not a state: we also need which litter is collected (a bitmask, at most 2^10 values) and how much energy is left. BFS by steps over `(cell, mask, energy)` finds the minimum, but the energy dimension multiplies the work. It can be pruned: reaching the same `(cell, mask)` again with **no more** energy than before, at a later or equal step, can never help. So we keep, for every `(cell, mask)`, the largest energy seen, and only enqueue a state that beats it.

## Steps

1. Number the litter cells and find the start. With no litter, return 0.
2. `best[cell][mask] = -1` everywhere, except the start with `energy`.
3. BFS level by level. Skip states with zero energy. For each neighbour that is not an obstacle, the new energy is full on a reset cell and one less otherwise; set the litter bit if the neighbour is litter.
4. If the mask becomes full, return the current step count. Otherwise enqueue the state only if its energy exceeds `best` for that `(cell, mask)`.
5. If the queue empties, return -1.

## Complexity

- **Time:** O(m · n · 2^L · E) in the worst case, where L ≤ 10 is the litter count and E the energy; the pruning keeps the real number of states far lower.
- **Space:** O(m · n · 2^L) for `best`.
