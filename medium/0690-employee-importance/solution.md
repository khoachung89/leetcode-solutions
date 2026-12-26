# 690. Employee Importance

**Difficulty:** Medium · **Tags:** Array, Hash Table, Tree, Depth-First Search, Breadth-First Search · [Problem on LeetCode](https://leetcode.com/problems/employee-importance/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each employee has an id, an importance score and a list of the ids of their direct reports. Given one id, add up the importance of that employee and of everyone below them in the reporting chain, at any depth.

## Idea

The reports form a tree (each employee has at most one manager), and the answer is the sum over the subtree rooted at the given id. The employees arrive as a plain list, so the only real work is to turn "id" into "employee" in O(1): build a hash map from id to employee first, then run any traversal (DFS with a stack here, BFS works the same) from the start id.

The repo's test harness builds LeetCode's `Employee` objects from `[[id, importance, [subordinate ids]], ...]` (type `Employee[]`).

## Steps

1. Build `byId`, a map from `id` to the employee object.
2. Push the start id on a stack and set `total = 0`.
3. Pop an id, add its employee's importance to `total`, push all of its subordinates.
4. When the stack is empty, return `total`.

## Complexity

- **Time:** O(n) for the map plus at most one visit per employee.
- **Space:** O(n) for the map and the stack.
