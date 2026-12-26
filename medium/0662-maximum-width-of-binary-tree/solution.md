# 662. Maximum Width of Binary Tree

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/maximum-width-of-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The width of a level is the distance from its leftmost to its rightmost node, counting the missing positions in between as if the tree were complete. Return the largest width over all levels.

## Idea

Number positions as in a heap: the root is 0 and the children of position `p` are `2p` and `2p + 1`. Then the width of a level is `last position - first position + 1`, and a breadth-first walk gives the first and last node of every level.

**Overflow.** Raw positions double on every level, so on a deep, thin tree they reach `2^depth`, far beyond 64 bits (and past 2^53, where JavaScript numbers lose precision). Only differences within a level matter, so subtract the level's first position from every position before computing the children. Positions then stay below about twice the level's width, which the problem keeps inside a signed 32-bit integer; C# still uses `long` because `2p + 1` can pass `int` range just before the subtraction.

## Steps

1. Start the level list with `(root, 0)`.
2. For each level: let `first` be the first position; update the answer with `last - first + 1`.
3. For each node `(node, pos)`, let `p = pos - first`; add the children with positions `2p` and `2p + 1`.
4. Move to the next level until it is empty.

## Complexity

- **Time:** O(n), each node is visited once.
- **Space:** O(w) for the widest level's nodes.
