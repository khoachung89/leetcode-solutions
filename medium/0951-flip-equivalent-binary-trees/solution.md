# 951. Flip Equivalent Binary Trees

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/flip-equivalent-binary-trees/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A flip swaps the two children of one node. Decide whether two binary trees with distinct values can be made identical by flipping any number of nodes in the first one.

## Idea

Two subtrees are flip equivalent when the roots match and their children match either straight (left-left, right-right) or crossed (left-right, right-left). Trying both pairings recursively can blow up, but because values are distinct the choice is forced: if the left children carry the same value (or are both missing) pair them straight, otherwise the only hope is the crossed pairing. That makes every node pair checked once.

The solution uses an explicit stack of node pairs instead of recursion, so deep trees cannot overflow the call stack.

## Steps

1. Push `(root1, root2)`.
2. Pop a pair. Both null: fine. One null or different values: return false.
3. Compare the left children's values; push the straight pairs if they match, else the crossed pairs.
4. When the stack empties, return true.

## Complexity

- **Time:** O(min(n1, n2)), each pair is handled once.
- **Space:** O(h) for the stack in the typical case, O(n) at worst.
