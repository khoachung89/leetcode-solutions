# 138. Copy List with Random Pointer

**Difficulty:** Medium · **Tags:** Hash Table, Linked List · [Problem on LeetCode](https://leetcode.com/problems/copy-list-with-random-pointer/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each node of a singly linked list also has a `random` pointer to any node of the list or to null. Build and return a deep copy: brand new nodes whose `next` and `random` pointers mirror the original's, never pointing back into the original list.

LeetCode names the node class `Node`; in this repo it is `RandomListNode` (fields `val`, `next`, `random`). Tests write a list as `[[val, randomIndex or null], ...]`; the harness also fails a result that reuses any original node.

## Idea

The hard part is `random`: when we copy node X, the copy of `X.random` may not exist yet. The simple fix is a hash map original -> copy built in a first pass (O(n) extra space). We can avoid the map by storing the mapping **inside the list itself**: insert each copy directly after its original. Then the copy of any node Y is just `Y.next`, so the copy of `X.random` is `X.random.next`. A last pass pulls the two interleaved lists apart and restores the original.

## Steps

1. Weave: for each original node X, insert a new node X' with the same value between X and X.next.
2. For each original X (stepping two at a time): if `X.random` is not null, set `X'.random = X.random.next`.
3. Unweave: for each original X, set `X.next = X'.next` and `X'.next = X'.next.next` (or null at the end).
4. Return the first copy.

## Complexity

- **Time:** O(n), three linear passes.
- **Space:** O(1) extra besides the copied list itself.
