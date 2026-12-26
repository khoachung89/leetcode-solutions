# 1306. Jump Game III

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Breadth-First Search · [Problem on LeetCode](https://leetcode.com/problems/jump-game-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Standing on index `start` of an array of non-negative numbers, you may jump from index `i` to `i + arr[i]` or `i - arr[i]` as long as you stay inside the array. Decide whether you can land on some index whose value is 0.

## Idea

Treat every index as a graph node with at most two outgoing edges. The question becomes "is any zero-valued node reachable from `start`?", which a plain BFS (or DFS) answers. A visited array is essential: jumps can form cycles (for example `i -> j -> i`), and without it the search would loop forever.

## Steps

1. Mark `start` as visited and put it in a queue.
2. Pop an index `i`. If `arr[i] == 0`, return true.
3. For both `i + arr[i]` and `i - arr[i]`, if it lies inside the array and is unvisited, mark it and enqueue it.
4. If the queue empties, return false.

## Complexity

- **Time:** O(n): every index is enqueued at most once.
- **Space:** O(n) for the visited array and the queue.
