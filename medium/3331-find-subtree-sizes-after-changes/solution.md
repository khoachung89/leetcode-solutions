# 3331. Find Subtree Sizes After Changes

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/find-subtree-sizes-after-changes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

At the same moment every node except the root is re-attached to its nearest ancestor that has the same letter (if any). Report the subtree sizes of the resulting tree.

## Idea

During a DFS, keep for every letter a stack of the ancestors on the current root path that carry that letter; the top of a node's letter stack is exactly its nearest same-letter ancestor. Because all changes use the original tree, they can all be read off in one walk. A new parent is always an original ancestor, so processing nodes in reverse pre-order still visits every child before its new parent when summing sizes.

## Steps

1. Build the children lists of the original tree.
2. Iterative DFS from the root: on entering a node, its new parent is the top of `last[letter]` (if non-empty); push the node; pop it when leaving.
3. Record the pre-order. Walk it backwards, adding each node's size to its new parent's size.

## Complexity

- **Time:** O(n).
- **Space:** O(n).
