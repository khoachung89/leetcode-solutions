# 2050. Parallel Courses III

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Graph Theory, Topological Sort, Directed Acyclic Graph · [Problem on LeetCode](https://leetcode.com/problems/parallel-courses-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Courses `1..n` each take a given number of months and some must be finished before others can start (the prerequisite graph has no cycles). Any number of courses may run at once. Return the minimum number of months needed to finish them all.

## Idea

With unlimited parallelism, every course should start the moment its last prerequisite finishes. So the earliest finish of a course is its own duration plus the latest finish among its prerequisites: a longest-path recurrence on a DAG. Processing courses in topological order (Kahn's algorithm) guarantees that all prerequisites of a course are final before the course itself is processed. The answer is the largest finish time over all courses, which is the length of the critical path.

## Steps

1. Build the adjacency list and in-degrees (shift to 0-based).
2. Queue every course with in-degree 0; `start[v] = 0` for all.
3. Pop `v`: `finish = start[v] + time[v]`; update the answer; for each successor `w`, set `start[w] = max(start[w], finish)`, decrement its in-degree and queue it at 0.
4. Return the maximum finish.

## Complexity

- **Time:** O(n + r) for n courses and r relations.
- **Space:** O(n + r).
