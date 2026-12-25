# 2508. Add Edges to Make Degrees of All Nodes Even

**Difficulty:** Hard · **Tags:** Hash Table, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/add-edges-to-make-degrees-of-all-nodes-even/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an undirected graph (no repeated edges, no self-loops), decide whether adding at most two new edges, again without repeats or self-loops, can make every node's degree even.

## Idea

A new edge changes the parity of exactly its two endpoints. Two edges touch at most four nodes, so the number of odd-degree nodes must be 0, 2 or 4 (it is always even). Each case is small enough to check directly:

- **0 odd nodes:** already done.
- **2 odd nodes `a`, `b`:** join them if they are not yet adjacent. Otherwise use a third node `c` adjacent to neither: edges `a-c` and `b-c` flip `c` twice, leaving it unchanged.
- **4 odd nodes:** we must pair them with two edges, and there are only three pairings; one of them must use two missing edges.
- **More than 4:** impossible.

## Steps

1. Build adjacency sets and collect the odd-degree nodes.
2. Apply the case analysis above, testing "not adjacent" with set lookups.

## Complexity

- **Time:** O(n + m); the two-odd case scans all nodes once.
- **Space:** O(n + m) for the adjacency sets.
