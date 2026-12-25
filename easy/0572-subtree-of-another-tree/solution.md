# 572. Subtree of Another Tree

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, String Matching, Binary Tree, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/subtree-of-another-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether some node of the first tree is the top of a subtree that matches the second tree exactly, in shape and values, all the way down to the leaves.

## Idea

A matching subtree has to start at some node of `root`. So visit every node of `root` and, at each one, run the classic "same tree" check against `subRoot`. Comparing values of the two tops first skips most of the expensive checks. Both walks use explicit stacks, so a deep, skewed tree does not hit the recursion limit.

## Steps

1. Push `root` on a stack and pop nodes one by one (any DFS order works).
2. For a popped node whose value equals `subRoot.val`, run `same(node, subRoot)`.
3. `same` pops pairs `(x, y)`: two nulls match; one null or different values means a mismatch; otherwise push the left pair and the right pair.
4. If any check succeeds, return `true`; push the node's children and continue. Return `false` when the stack is empty.

## Complexity

- **Time:** O(m · n) in the worst case (m, n = sizes of the two trees); a serialization plus string-matching (KMP) or tree hashing variant reaches O(m + n).
- **Space:** O(m + n) for the two stacks.
