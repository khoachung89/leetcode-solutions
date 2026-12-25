# 4085. Find Root of a Colored Tree

**Difficulty:** Medium · **Tags:** Tree, Graph · [Problem on LeetCode](https://leetcode.com/problems/find-root-of-a-colored-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Each node of a tree is coloured R, B or W. Find a node that, used as the root, gives every node at most two children and colours every depth level with one colour following the cycle R → B → W → R. Return it, or -1.

## Idea
The level pattern says exactly that every edge goes from a parent of colour `c` to a child of the next colour in the cycle. On a cycle of length 3, two different colours are next to each other in exactly one direction, so **every edge has a forced direction** (and an edge with equal colours makes the task impossible). A rooting exists only if these directions form a tree hanging from one node: exactly one node with no incoming edge and every other node with exactly one. That node is then the only candidate. Its children are all its neighbours, so it needs degree ≤ 2; every other node loses one neighbour to its parent and has degree ≤ 3, so it has at most two children automatically.

## Steps
1. For every edge, return -1 if the colours match; otherwise add an incoming edge to the endpoint whose colour follows the other's.
2. If some node has two incoming edges, or the number of nodes with none is not exactly one, return -1.
3. Return that node if its degree is at most 2, else -1.

## Complexity
- **Time:** O(n).
- **Space:** O(n).
