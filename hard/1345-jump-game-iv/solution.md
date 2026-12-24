# 1345. Jump Game IV

**Difficulty:** Hard · **Tags:** Array, Hash Table, Breadth-First Search · [Problem on LeetCode](https://leetcode.com/problems/jump-game-iv/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Starting at index 0, each move goes one step left, one step right, or to any other index holding the same value. Find the fewest moves to reach the last index.

## Idea

All moves cost the same, so this is a shortest path in an unweighted graph: breadth-first search. The catch is the "same value" edges: a value that appears `m` times forms a clique with `m^2` edges, which is too many if scanned naively.

The fix: the first time BFS dequeues any index with value `v`, it reaches all indices with value `v` at once. Scanning that group again later can never find a shorter distance, so the group is deleted from the map right after its first use. Each group is then scanned once in total, and the BFS stays linear.

## Steps

1. If the array has one element, return 0.
2. Map each value to the list of indices holding it.
3. BFS from index 0 with a distance array (-1 = unvisited).
4. For a dequeued index `i`, the candidates are the indices of `arr[i]`'s group (then remove that group from the map), plus `i - 1` and `i + 1`.
5. Give each unvisited candidate the distance `dist[i] + 1`, return it if it is the last index, otherwise enqueue it.

## Complexity

- **Time:** O(n), every index is enqueued once and every value group is scanned once.
- **Space:** O(n) for the map, the distances and the queue.
