# 1267. Count Servers that Communicate

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-servers-that-communicate/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A 0/1 grid marks where servers stand. Two servers can talk when they are in the same row or the same column. Count the servers that can talk to at least one other server.

## Idea

The question about one server is local: is it alone in its row **and** alone in its column? If either line holds a second server, it communicates. So there is no need for connected components (as the DFS or union-find tags suggest); a count of servers per row and per column answers the question for every cell in O(1).

## Steps

1. First pass: for each server at `(i, j)`, increment `rows[i]` and `cols[j]`.
2. Second pass: count the servers with `rows[i] > 1` or `cols[j] > 1`.
3. Return that count.

## Complexity

- **Time:** O(m · n), two passes over the grid.
- **Space:** O(m + n) for the counters.
