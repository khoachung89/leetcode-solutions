# 789. Escape The Ghosts

**Difficulty:** Medium · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/escape-the-ghosts/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You start at the origin of an infinite grid and want to reach a target cell; several ghosts start elsewhere. Everyone moves one step (or stays) per turn, simultaneously. Decide whether you can reach the target without any ghost ever being on the same cell as you at the same moment, assuming the ghosts play optimally.

## Idea

Do not simulate a chase. If some ghost can reach the target in as many steps as you, or fewer, it just goes there and waits, and you can never arrive safely. Conversely, if every ghost is strictly farther from the target, none can intercept you on a shortest path: a ghost that met you at some cell on the way could continue to the target along your remaining path and get there no later than you, contradicting that it is strictly farther. On a grid the number of steps is the Manhattan distance.

## Steps

1. Compute your distance `|tx| + |ty|`.
2. For each ghost compute `|gx - tx| + |gy - ty|`.
3. Return true only if every ghost's distance is strictly greater than yours.

## Complexity

- **Time:** O(g) for g ghosts.
- **Space:** O(1).
