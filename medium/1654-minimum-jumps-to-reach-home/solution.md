# 1654. Minimum Jumps to Reach Home

**Difficulty:** Medium · **Tags:** Array, Hash Table, Breadth-First Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-jumps-to-reach-home/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A bug starts at 0 on a number line and wants to reach `x`. Each jump moves it `a` forward or `b` backward, it may never jump backward twice in a row, never land on a negative position, and never land on a forbidden position. Return the fewest jumps, or -1 if `x` cannot be reached.

## Idea
Every jump costs 1, so breadth-first search gives the fewest jumps. A position alone is not a full state: whether the bug may jump backward next depends on its last jump, so the state is `(position, lastWasBackward)`.

The line is infinite to the right, so the search needs a ceiling. A known bound is `max(x, max(forbidden)) + a + b`: past the last forbidden point and past `x`, going further right only repeats patterns already available closer in, so some shortest path never exceeds it. With that ceiling there are at most `2 * (limit + 1)` states.

## Steps
1. Put the forbidden positions in a set and compute `limit`.
2. BFS from `(0, false)`, level by level, counting jumps.
3. From `(p, back)`: jump forward to `p + a` if it is at most `limit` and allowed; jump backward to `p - b` only if `back` is false, the target is non-negative and allowed.
4. Mark each `(position, back)` state when it is queued; return the level when `x` is popped, or -1 when the queue empties.

## Complexity
- **Time:** O(limit), each of the `2 * (limit + 1)` states is processed once.
- **Space:** O(limit) for the visited table and queue.
