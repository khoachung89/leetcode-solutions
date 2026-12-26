# 2181. Merge Nodes in Between Zeros

**Difficulty:** Medium · **Tags:** Linked List, Simulation · [Problem on LeetCode](https://leetcode.com/problems/merge-nodes-in-between-zeros/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A linked list starts and ends with 0 and has no two zeros next to each other. Replace each run of nodes between two zeros by a single node holding the run's sum, and drop the zeros.

## Idea

Walk the list once, keeping a running sum. Every zero after the first marks the end of a run: append a node with the sum to the result and reset the sum. Since zeros are never adjacent, every run is non-empty and every sum is positive.

## Steps

1. Create a dummy head and a `tail` pointer; `total = 0`.
2. Walk from `head.next` (the first node is the leading zero):
   - non-zero value: add it to `total`;
   - zero: append a node with `total`, reset `total = 0`.
3. Return `dummy.next`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1) besides the output list.
