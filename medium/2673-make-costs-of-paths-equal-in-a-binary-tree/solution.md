# 2673. Make Costs of Paths Equal in a Binary Tree

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Greedy, Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/make-costs-of-paths-equal-in-a-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A perfect binary tree with `n` nodes is stored as an array (node `i` has children `2i` and `2i + 1`, 1-indexed). Each node has a cost, and you may increase any cost by 1 per move. Make every root-to-leaf path cost the same with the fewest moves.

## Idea

Look at two sibling leaves. Their paths share everything above them, so their own costs must end equal, and the cheapest fix is to raise the smaller one to the larger: `|left - right|` moves. Raising more is never needed because any later adjustment can happen higher up, where one move fixes both siblings at once. After this, the pair behaves like a single leaf whose cost is the parent's cost plus the larger child. Repeat bottom-up until the root.

## Steps

1. Copy the costs into a 1-indexed array `c`.
2. For `i` from `n / 2` down to 1: add `|c[2i] - c[2i + 1]|` to the answer and add `max(c[2i], c[2i + 1])` to `c[i]`.
3. Return the total.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the copy (O(1) if the input may be modified).
