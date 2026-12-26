# 752. Open the Lock

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Breadth-First Search, Bidirectional Search · [Problem on LeetCode](https://leetcode.com/problems/open-the-lock/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A lock has four wheels of digits 0-9 that wrap around, and it starts at `0000`. One move turns one wheel by one notch. Some combinations are forbidden because the lock jams there. Return the fewest moves to reach a target combination, or -1 if it cannot be reached.

## Idea

There are only 10,000 combinations, and every move costs the same, so this is the shortest path in an unweighted graph whose nodes are the combinations and whose edges are single notch turns (8 per node). Breadth-first search finds it level by level. Putting the dead ends into the visited set from the start makes BFS never enter them; if `0000` itself is a dead end the lock is stuck from the start.

## Steps

1. Put every dead end into `seen`. If `0000` is there, return -1; otherwise add it and start a queue with `0000`.
2. Process the queue one level at a time, counting levels in `steps`.
3. For each combination: if it is the target, return `steps`. Otherwise try turning each wheel up and down (with wrap-around) and enqueue each unseen result.
4. If the queue empties, return -1.

## Complexity

- **Time:** O(10^4 * 8 * 4): each of the 10^4 states is expanded once, making 8 neighbours of length 4.
- **Space:** O(10^4) for the visited set and the queue.
