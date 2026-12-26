# 207. Course Schedule

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Directed Acyclic Graph · [Problem on LeetCode](https://leetcode.com/problems/course-schedule/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Courses are numbered `0..n-1` and each pair `[a, b]` says course `b` must be finished before course `a`. Decide whether every course can be completed.

## Idea

Draw an edge `b -> a` for each requirement. All courses can be taken exactly when this directed graph has no cycle. Kahn's algorithm checks that directly: repeatedly take a course that has no unfinished prerequisites (in-degree 0) and "finish" it, which lowers the in-degree of the courses that depend on it. If a cycle exists, the courses on it never reach in-degree 0, so fewer than `n` courses get taken.

## Steps

1. Build adjacency lists `pre -> course` and count each course's in-degree.
2. Put every course with in-degree 0 in a queue.
3. Pop a course, count it as taken, and decrement the in-degree of each dependent course; push any that drop to 0.
4. Return whether the number of taken courses equals `n`.

## Complexity

- **Time:** O(V + E), each course and each requirement is processed once.
- **Space:** O(V + E) for the graph, in-degrees and queue.
