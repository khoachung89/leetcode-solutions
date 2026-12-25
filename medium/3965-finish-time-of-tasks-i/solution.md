# 3965. Finish Time of Tasks I

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/finish-time-of-tasks-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Tasks form a tree rooted at 0. A leaf finishes at its base time; any other task finishes at `latest + (latest - earliest) + baseTime`, where `earliest` and `latest` are the smallest and largest finish times of its children. Return the root's finish time.

## Idea
A task's value depends only on its children, which is the definition of a **post-order** tree DP. To avoid deep recursion on a path-shaped tree with `10^5` nodes, list the nodes in BFS order from the root (parents before children) and process that list backwards (children before parents).

## Steps
1. Build child lists from the parent-to-child edges.
2. BFS from 0 to get an order.
3. Walk the order in reverse: a leaf gets `baseTime`, an inner node gets `2 * latest - earliest + baseTime` from its children.
4. Return the value of node 0 (it can exceed 32 bits).

## Complexity
- **Time:** O(n).
- **Space:** O(n).
