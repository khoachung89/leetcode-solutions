# 105. Construct Binary Tree from Preorder and Inorder Traversal

**Difficulty:** Medium · **Tags:** Array, Hash Table, Divide and Conquer, Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given the preorder and the inorder sequence of the same binary tree (all values distinct), rebuild the tree and return its root.

## Idea

Each sequence tells us something the other one cannot:

- in **preorder** the first value of any subtree's range is that subtree's root;
- in **inorder** the root splits its range: everything before it is the left subtree, everything after it is the right subtree.

So the root is `preorder[p]`; finding it in inorder at index `i` tells us the left subtree has `k = i - q` nodes. In preorder the left subtree then occupies the next `k` values and the right subtree the rest. Both halves are the same problem on smaller ranges: divide and conquer.

Two details make it fast and safe:

- a hash map from value to inorder index finds the split in O(1) instead of a linear scan (which would make a chain-shaped tree O(n^2));
- ranges are described by start indexes and a size, never by slicing arrays, and an explicit stack of pending ranges replaces recursion, so a 3000-node chain cannot overflow the call stack. A dummy node lets the root be attached like any other child.

## Steps

1. Map each inorder value to its index.
2. Push the task "build `size = n` nodes from preorder start `0` and inorder start `0`, attach as `dummy.left`".
3. Pop a task; skip it if `size` is 0. Create the node `preorder[p]` and attach it to its parent.
4. Let `k = pos[value] - q`. Push the left task `(p + 1, q, k)` and the right task `(p + 1 + k, q + k + 1, size - 1 - k)`, both with the new node as parent.
5. When the stack is empty, return `dummy.left`.

## Complexity

- **Time:** O(n), each value creates one node and each lookup is O(1) on average.
- **Space:** O(n) for the map and the task stack.
