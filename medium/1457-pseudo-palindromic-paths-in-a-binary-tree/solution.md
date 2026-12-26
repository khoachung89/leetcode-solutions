# 1457. Pseudo-Palindromic Paths in a Binary Tree

**Difficulty:** Medium · **Tags:** Bit Manipulation, Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/pseudo-palindromic-paths-in-a-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every node holds a digit from 1 to 9. Count the root-to-leaf paths whose digits could be rearranged into a palindrome.

## Idea

A multiset of characters can form a palindrome exactly when at most one of them occurs an odd number of times. So along a path we only need the parity of each digit's count: nine bits. Flipping bit `d` with XOR when we step on digit `d` keeps the parity mask up to date in O(1), and at a leaf the test "at most one bit set" is `mask & (mask - 1) == 0`.

## Steps

1. Push `(root, 0)` on a stack (iterative DFS avoids deep recursion on a chain-shaped tree).
2. Pop `(node, mask)` and set `mask ^= 1 << node.val`.
3. At a leaf, count the path if `mask & (mask - 1) == 0`.
4. Otherwise push each existing child with the updated mask. Each child gets its own copy of the integer, so no undo step is needed.

## Complexity

- **Time:** O(n), each node is visited once.
- **Space:** O(h) for the stack, where `h` is the tree height (O(n) in the worst case).
