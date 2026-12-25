# 3310. Remove Methods From Project

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/remove-methods-from-project/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Method `k` has a bug. It and every method it reaches through calls (directly or indirectly) form a suspicious group, which may be removed only as a whole and only if no method outside the group calls a method inside it. Return the methods left after removing the group when that is allowed, or all methods when it is not.

## Idea

Two simple graph facts settle it. First, the suspicious group is the set of nodes reachable from `k`, which one DFS or BFS finds. Second, removal is blocked exactly when some edge goes from a non-suspicious method into a suspicious one. Edges in the other direction cannot exist, since anything a suspicious method calls is itself suspicious.

## Steps

1. Build the call graph as adjacency lists.
2. Run an iterative DFS from `k` and mark every reached method suspicious.
3. Scan the invocations: if one goes from an unmarked method to a marked one, return every method.
4. Otherwise return the unmarked methods.

## Complexity

- **Time:** O(n + e), one DFS and one pass over the `e` invocations.
- **Space:** O(n + e) for the graph and the marks.
