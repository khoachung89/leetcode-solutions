# 1161. Maximum Level Sum of a Binary Tree

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/maximum-level-sum-of-a-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Number the depths of a binary tree from 1 at the root. Return the depth whose node values add up to the largest total; on a tie, the shallowest such depth.

## Idea

Level-order traversal processes the tree one depth at a time, so each round of the BFS gives one level sum directly. Comparing with a strict `>` keeps the first (smallest) level on ties. Values can be negative, so the running best must start at minus infinity, not 0.

## Steps

1. Start the queue with the root; `level = 0`, `bestSum = -inf`.
2. While the queue is not empty: increase `level`, sum the values of the current queue and collect the children for the next round.
3. If the sum is strictly greater than `bestSum`, record it and the level.
4. Return the recorded level.

## Complexity

- **Time:** O(n), each node is visited once.
- **Space:** O(w), the widest level held in the queue.
