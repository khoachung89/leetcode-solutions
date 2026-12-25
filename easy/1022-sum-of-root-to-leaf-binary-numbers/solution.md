# 1022. Sum of Root To Leaf Binary Numbers

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/sum-of-root-to-leaf-binary-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every node holds a bit. Reading the bits from the root down to a leaf gives a binary number (root is the most significant bit). Return the sum of these numbers over all leaves.

## Idea

We never need to build the path as a string. Going one step down a path appends one bit, which is "double the number, then add the bit". So each node only needs the value of the path above it, which we carry down with the node during a depth-first walk. At a leaf the carried value is a finished number.

## Steps

1. Push `(root, 0)` on a stack (nothing for an empty tree).
2. Pop `(node, above)` and compute `cur = above * 2 + node.val`.
3. If `node` is a leaf, add `cur` to the total.
4. Otherwise push each existing child with `cur`.
5. Return the total.

## Complexity

- **Time:** O(n), each node is handled once.
- **Space:** O(h) for the stack, where `h` is the tree height (O(n) in the worst case).
