# 99. Recover Binary Search Tree

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/recover-binary-search-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary search tree became invalid because the values of exactly two nodes were exchanged. Put it right in place, without changing the tree's shape. The follow-up asks for O(1) extra space instead of O(n).

## Idea

The in-order sequence of a valid BST is strictly increasing. Swapping two values creates "drops" (a value larger than the one after it) in that sequence:

- If the swapped nodes are neighbours in in-order, there is one drop: `1 3 2 4` → swap `3` and `2`.
- Otherwise there are two drops: `1 5 3 4 2 6` has drops `5 > 3` and `4 > 2`. The misplaced values are the **larger** element of the first drop (`5`) and the **smaller** element of the last drop (`2`).

Both cases are covered by: at the first drop remember `first = prev`; at every drop set `second = current`. Then swap the values of `first` and `second`.

To walk in-order in O(1) space, use **Morris traversal**. When a node `cur` has a left subtree, find its in-order predecessor (the rightmost node of that subtree). If the predecessor's right pointer is empty, point it at `cur` (a temporary "thread") and descend left. When we later arrive back at `cur` through that thread, the left subtree is finished: remove the thread, visit `cur`, and go right. Every thread is removed, so the tree's shape is restored; the walk must run to the end for that reason.

## Steps

1. `first = second = prev = null`, `cur = root`.
2. While `cur` exists:
   - If `cur.left` exists, find the predecessor `pred`. If `pred.right` is empty, set it to `cur`, move `cur` left and continue. Otherwise clear `pred.right` and fall through to the visit.
   - Visit: if `prev.val > cur.val`, set `first = prev` if not yet set, and `second = cur`. Then `prev = cur`, `cur = cur.right`.
3. Swap `first.val` and `second.val`.

A simpler version with an explicit stack (as in problem 94) uses O(h) space and the same drop logic.

## Complexity

- **Time:** O(n): each edge is walked at most a constant number of times by the threading.
- **Space:** O(1).
