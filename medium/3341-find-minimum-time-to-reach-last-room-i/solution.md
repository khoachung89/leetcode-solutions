# 3341. Find Minimum Time to Reach Last Room I

**Difficulty:** Medium · **Tags:** Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/find-minimum-time-to-reach-last-room-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rooms form a grid. You start in the top-left room at time 0, a step to a neighbouring room takes one second, and you may only start stepping into room `(i, j)` once the time is at least `moveTime[i][j]`. Find the earliest time you can stand in the bottom-right room.

## Idea

This is a shortest-path problem where the cost of an edge depends on the time you arrive: entering `(i, j)` at the earliest takes you to `max(now, moveTime[i][j]) + 1`. That function never decreases as `now` grows, so arriving earlier is never worse, and Dijkstra's algorithm stays correct: always expand the room with the smallest known arrival time.

## Steps

1. `dist[0][0] = 0`, every other room infinity; push `(0, 0, 0)` onto a min-heap.
2. Pop the smallest time `d` at room `(i, j)`; skip it if stale; return it if it is the target.
3. For each neighbour, the candidate time is `max(d, moveTime[ni][nj]) + 1`; if it improves `dist`, store it and push it.

## Complexity

- **Time:** O(n·m·log(n·m)).
- **Space:** O(n·m).
