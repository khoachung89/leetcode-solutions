# 2058. Find the Minimum and Maximum Number of Nodes Between Critical Points

**Difficulty:** Medium · **Tags:** Linked List · [Problem on LeetCode](https://leetcode.com/problems/find-the-minimum-and-maximum-number-of-nodes-between-critical-points/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A node with both a previous and a next node is critical when its value is strictly greater than both neighbours (a peak) or strictly smaller than both (a valley). Return the smallest and the largest distance between two distinct critical nodes, or `[-1, -1]` if there are fewer than two of them.

## Idea

Critical nodes are discovered in increasing index order during one walk. The largest distance is always between the first and the last critical node, so we only need to remember the first index. The smallest distance must be between two consecutive critical nodes (any other pair spans a consecutive pair, so it is at least as long), so we only need the previous critical index to update the minimum.

## Steps

1. Walk the list with `prev`, `cur`, `next` and the index of `cur` (starting at 1).
2. If `cur` is a peak or a valley: if it is the first one, store its index in `first`; otherwise update `minGap` with `index - last`. Then set `last = index`.
3. After the walk, if `first == last` (no or one critical node) return `[-1, -1]`.
4. Otherwise return `[minGap, last - first]`.

## Complexity

- **Time:** O(n), one pass over the list.
- **Space:** O(1).
