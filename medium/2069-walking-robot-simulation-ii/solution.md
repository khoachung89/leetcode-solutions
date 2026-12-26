# 2069. Walking Robot Simulation II

**Difficulty:** Medium · **Tags:** Design, Simulation · [Problem on LeetCode](https://leetcode.com/problems/walking-robot-simulation-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a robot on a `width x height` grid that starts at the bottom-left corner facing east. When a step would leave the grid it turns 90 degrees counter-clockwise and tries again. Support moving a number of steps and reporting the position and the facing direction.

## Idea

The robot never leaves the border: it just goes round the rim counter-clockwise. So its state is a single number, the distance travelled along the rim, taken modulo the perimeter `2 * (w - 1) + 2 * (h - 1)`. Huge step counts become one modulo. Position and direction are then read off by checking which side of the rectangle that offset falls on.

The one trap is the origin: before any move the robot faces east, but after it has moved and lands on `(0, 0)` again it arrived going down the left side, so it faces south. A `moved` flag tells the two apart.

## Steps

1. Store `w`, `h`, the perimeter `P`, the offset `idx = 0` and `moved = false`.
2. `step(num)`: set `moved = true` and `idx = (idx + num) % P`.
3. `getPos()`: walk the offset through the four sides: bottom `(idx, 0)`, right `(w - 1, ·)`, top going west, left going south.
4. `getDir()`: offset 0 gives `"East"` before any move and `"South"` after; otherwise `(0, w-1]` is East, the next `h - 1` are North, the next `w - 1` West, the rest South. A corner keeps the direction the robot arrived with.

## Complexity

- **Time:** O(1) per call.
- **Space:** O(1).
