# 1130. Minimum Cost Tree From Leaf Values

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Stack, Greedy, Monotonic Stack, Cartesian Tree · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-tree-from-leaf-values/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a binary tree in which every internal node has exactly two children and the leaves, read left to right, are the given array. Each internal node is worth the product of the largest leaf in its left subtree and the largest leaf in its right subtree. Return the smallest possible sum of internal node values.

## Idea

Building the tree bottom-up is the same as repeatedly merging two adjacent items of the array: merging `a` and `b` costs `a * b` and leaves `max(a, b)` in their place (the larger leaf is what the parent will "see"). So every merge removes the smaller of the two, paying its value times its partner.

Which item should go first? The smallest one: it can never stand for a bigger subtree later, so it is cheapest to remove it now, and to pair it with the smaller of its two neighbours. Removing the smallest leaf first never hurts (an exchange argument), so the greedy is optimal. Doing this naively is O(n^2); the monotonic stack does it in O(n):

- keep a decreasing stack; when a new value `a` arrives that is at least the top `mid`, the top is a local minimum whose neighbours are the item below it and `a`;
- pop it and pay `mid * min(below, a)`;
- at the end the stack is decreasing, and each remaining item merges with the item to its left.

An O(n^3) interval DP (`dp[i][j] = min over k of dp[i][k] + dp[k+1][j] + max(i..k) * max(k+1..j)`) also works for `n <= 40`, but the stack is both simpler and faster.

## Steps

1. Start with a stack holding a sentinel larger than every value, and `cost = 0`.
2. For each `a`: while the top is `<= a`, pop it as `mid` and add `mid * min(newTop, a)`; then push `a`.
3. While more than one real value remains, pop the top and add `top * newTop`.
4. Return `cost`.

## Complexity

- **Time:** O(n), each value is pushed and popped once.
- **Space:** O(n) for the stack.
