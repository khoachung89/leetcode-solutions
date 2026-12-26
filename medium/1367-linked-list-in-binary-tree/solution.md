# 1367. Linked List in Binary Tree

**Difficulty:** Medium · **Tags:** Linked List, Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/linked-list-in-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether the values of a linked list appear, in order, along some downward path of a binary tree (the path may start at any node and must go from parent to child).

## Idea

The direct approach tries to match the list starting from every tree node, which costs O(tree size x list length) in the worst case (for example, all values 1 and a list ending in 2).

Every root-to-node path is a string, and we are looking for the list as a substring of one of these strings. That is the job of KMP: build the failure table of the list once, then walk the tree carrying the KMP state (how many list values are currently matched). A child inherits the state of its parent, so sibling branches do not interfere. When the state reaches the list length, the list was found. Each node advances the automaton in amortised constant time along its own root path, and an explicit stack avoids deep recursion.

## Steps

1. Copy the list values into `pat` and build the KMP failure table `fail`.
2. Push `(root, 0)` on a stack.
3. Pop `(node, k)`; skip empty nodes. While `k > 0` and `node.val != pat[k]`, set `k = fail[k - 1]`. If `node.val == pat[k]`, increase `k`.
4. If `k == len(pat)`, return true. Otherwise push both children with state `k`.
5. When the stack is empty, return false.

## Complexity

- **Time:** O(n + m) for typical inputs and O(n * m) in the worst case, for `n` tree nodes and a list of length `m`: each node may fall back through the failure table, at most `m` steps. The KMP state still avoids restarting a full comparison at every node.
- **Space:** O(n + m) for the stack and the failure table.
