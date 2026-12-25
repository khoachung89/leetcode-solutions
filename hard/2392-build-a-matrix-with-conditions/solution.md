# 2392. Build a Matrix With Conditions

**Difficulty:** Hard · **Tags:** Array, Graph Theory, Topological Sort, Matrix, Directed Acyclic Graph · [Problem on LeetCode](https://leetcode.com/problems/build-a-matrix-with-conditions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Place the numbers `1..k` once each in a `k x k` grid (zeros elsewhere) so that a list of "this number sits in a higher row than that one" rules and a list of "this number sits in a column to the left of that one" rules all hold. Return any such grid, or an empty list if none exists.

## Idea

The row rules only talk about rows and the column rules only talk about columns, so the two halves are independent. Each list of rules is a directed graph on `1..k`, and "a comes strictly before b" for every edge is exactly a **topological order**. A topological order exists if and only if the graph has no cycle.

Give every number its own row (its position in the row order) and its own column (its position in the column order). With `k` numbers and `k` rows and columns, every number gets a distinct row and a distinct column, so no two numbers collide, and every rule is satisfied strictly.

## Steps

1. Run Kahn's algorithm on the row rules: count in-degrees, start with the numbers of in-degree 0, and record the position at which each number is taken off the queue.
2. Do the same for the column rules.
3. If either run places fewer than `k` numbers, that graph has a cycle: return `[]`.
4. Otherwise build a zero `k x k` grid and put each number `v` at `[rowPos[v], colPos[v]]`.

## Complexity

- **Time:** O(k² + n + m) for the grid plus the two sorts, where n and m are the numbers of rules.
- **Space:** O(k² + n + m).
