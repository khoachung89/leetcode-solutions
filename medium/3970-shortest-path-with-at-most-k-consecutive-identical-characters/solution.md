# 3970. Shortest Path With At Most K Consecutive Identical Characters

**Difficulty:** Medium · **Tags:** String, Graph Theory, Heap (Priority Queue), Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/shortest-path-with-at-most-k-consecutive-identical-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every node of a directed weighted graph carries a letter. Find the cheapest walk from node 0 to node `n - 1` such that, reading the letters of the visited nodes in order, no letter repeats more than `k` times in a row. Nodes may be visited again. Return -1 if no such walk exists.

## Idea

Plain Dijkstra on nodes fails, because a cheaper arrival at a node may come with a longer run of equal letters, which blocks moves that a costlier arrival would allow. The only extra information that matters for the future is the length of the current run, so make it part of the state: `(node, run)` with `1 ≤ run ≤ k`. Moving along `u → v` gives `run + 1` if `v` has the same letter as `u`, otherwise 1; states with a run above `k` are forbidden. Weights are positive, so Dijkstra on this expanded graph (at most `n·k` states and `m·k` edges) is correct, and the first time node `n - 1` leaves the heap its distance is the answer.

## Steps

1. If `n == 1` the empty walk works: return 0.
2. Build adjacency lists. `dist[(0, 1)] = 0`, push it on a min-heap.
3. Pop the smallest state; skip it if stale; return its distance if its node is `n - 1`.
4. For each edge `u → v` of weight `w`, compute the new run; if it is at most `k` and improves `dist[(v, run')]`, update and push.
5. If the heap empties, return -1.

## Complexity

- **Time:** O(k · (n + m) · log(k · m)).
- **Space:** O(k · n + m).
