# 735. Asteroid Collision

**Difficulty:** Medium · **Tags:** Array, Stack, Simulation · [Problem on LeetCode](https://leetcode.com/problems/asteroid-collision/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Asteroids move along a line: the sign is the direction (positive goes right) and the absolute value is the size. When two meet, the smaller explodes, and equal sizes both explode. Return what is left after all collisions.

## Idea

Only a right-mover followed later by a left-mover can meet. Keep the survivors so far on a stack. A new left-mover collides with the right-movers on top of the stack one by one, nearest first, which is exactly stack order. Everything else is simply pushed.

## Steps

1. For each asteroid `a`:
   - while `a` is moving left, alive, and the top of the stack is moving right: if the top is smaller, pop it and keep going; if equal, pop it and `a` dies; if bigger, `a` dies.
   - if `a` survived, push it.
2. The stack is the answer.

## Complexity

- **Time:** O(n), each asteroid is pushed and popped at most once
- **Space:** O(n)
