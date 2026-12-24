# 2751. Robot Collisions

**Difficulty:** Hard · **Tags:** Array, Stack, Sorting, Simulation · [Problem on LeetCode](https://leetcode.com/problems/robot-collisions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Robots stand on a line at distinct positions, each with a health and a direction (left or right), all moving at the same speed. When two meet, the weaker one is destroyed and the stronger loses 1 health; equal health destroys both. Return the healths of the survivors, listed in the robots' original input order.

## Idea

Only a right-mover followed (further right) by a left-mover can ever meet. Sorted by position, this is the classic "asteroid collision" pattern: sweep left to right, push right-movers on a stack, and when a left-mover arrives it fights the nearest right-mover on the stack (the top), again and again, until it dies or the stack is empty. A left-mover that empties the stack escapes forever. Healths are updated in place by original index, so the survivors can be read back in input order at the end.

## Steps

1. Sort robot indices by position; copy the healths.
2. For each robot `i` in that order:
   - moving right: push `i`;
   - moving left: while `i` is alive and the stack is not empty, compare with the top `j`: the weaker one gets health 0 (popped if it is `j`) and the stronger loses 1; on a tie both become 0 and `j` is popped.
3. Return every health still above 0, in original index order.

## Complexity

- **Time:** O(n log n) for sorting; each robot is pushed and popped at most once, and each fight kills at least one robot.
- **Space:** O(n).
