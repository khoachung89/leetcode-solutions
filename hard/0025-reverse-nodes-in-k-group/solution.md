# 25. Reverse Nodes in k-Group

**Difficulty:** Hard · **Tags:** Linked List, Recursion · [Problem on LeetCode](https://leetcode.com/problems/reverse-nodes-in-k-group/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split a linked list into consecutive blocks of `k` nodes and reverse the order of the nodes inside each full block. A final block shorter than `k` keeps its order. Only links may change, not node values, and extra memory should be O(1).

## Idea

Handle the list one block at a time. Keep `groupPrev`, the node right before the current block (a dummy node plays this role for the first block).

1. Look ahead: walk `k` steps from `groupPrev`. If the list ends first, the rest is a short block and we are done. Otherwise we found `kth`, the last node of the block, and `groupNext = kth.next` is where the next block starts.
2. Reverse the block with the usual three-pointer list reversal, but start `prev` at `groupNext` instead of `null`. That way the block's old first node automatically points at the next block once it is reversed.
3. Reconnect the front: `groupPrev.next` must now point at `kth`, the new first node. The old first node is now the block's last node, so it becomes the next `groupPrev`.

This is Swap Nodes in Pairs (problem 24) generalised from 2 to `k`.

## Steps

1. `dummy.next = head`; `groupPrev = dummy`.
2. Loop:
   - Advance `kth` from `groupPrev` by `k` nodes; if it becomes `null`, return `dummy.next`.
   - `groupNext = kth.next`.
   - `prev = groupNext`, `cur = groupPrev.next`; while `cur != groupNext`: flip `cur.next` to `prev` and step forward.
   - `first = groupPrev.next`; `groupPrev.next = kth`; `groupPrev = first`.

## Complexity

- **Time:** O(n): each node is visited a constant number of times (once in the look-ahead, once in the reversal).
- **Space:** O(1).
