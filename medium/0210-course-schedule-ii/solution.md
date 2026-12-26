# 210. Course Schedule II

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort · [Problem on LeetCode](https://leetcode.com/problems/course-schedule-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same setting as Course Schedule: courses `0..n-1` and pairs `[a, b]` meaning `b` comes before `a`. Return any order in which all courses can be taken, or an empty array if no such order exists.

## Idea

An order that respects every requirement is a topological order of the graph with edges `b -> a`. Kahn's algorithm produces one as a side effect: the sequence in which courses leave the queue (each one only after all its prerequisites have left) is a valid order. If a cycle blocks some courses, the sequence comes out shorter than `n`, and we return `[]`.

## Steps

1. Build adjacency lists `pre -> course` and in-degrees.
2. Seed the queue with every course of in-degree 0.
3. Pop a course, append it to the order, and decrement the in-degree of each course that depends on it; push those that reach 0.
4. If the order holds all `n` courses return it, otherwise return `[]`.

Any valid order is accepted, so the tests list every valid order for small inputs.

## Complexity

- **Time:** O(V + E).
- **Space:** O(V + E) for the graph, in-degrees and the order.
