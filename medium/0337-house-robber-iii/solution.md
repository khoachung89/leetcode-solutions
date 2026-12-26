# 337. House Robber III

**Difficulty:** Medium · **Tags:** Dynamic Programming, Tree, Depth-First Search, Binary Tree, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/house-robber-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Houses form a binary tree and each holds some money. Pick a set of nodes with the largest total such that no picked node is the direct parent of another picked node.

## Idea

Whether a node may be picked depends only on whether its parent was picked. So each subtree can be summarised by two numbers:

- `take`: the best total inside the subtree when its root **is** picked (then both children must be skipped);
- `skip`: the best total when the root is **not** picked (each child then picks whichever of its own two numbers is larger).

`take = val + left.skip + right.skip` and `skip = max(left) + max(right)`. An empty subtree is `(0, 0)`. Children are computed before parents (post-order); the answer is `max(take, skip)` at the root.

Trying "pick this node or not" recursively without remembering results revisits grandchildren many times; carrying both values up removes all repeated work.

The tree can be a chain of 10^4 nodes, so the solutions collect nodes in pre-order with a stack and process them in reverse, which guarantees children come first, instead of recursing.

## Steps

1. If the tree is empty, return 0.
2. Collect nodes in pre-order with an explicit stack.
3. Walk that list backwards. For each node, read `(take, skip)` of both children (`(0, 0)` for a missing child) and store `take = val + ls + rs`, `skip = max(lt, ls) + max(rt, rs)`.
4. Return `max(take, skip)` of the root.

## Complexity

- **Time:** O(n), every node is handled once.
- **Space:** O(n) for the node list and the stored pairs.
