# 2074. Reverse Nodes in Even Length Groups

**Difficulty:** Medium · **Tags:** Linked List · [Problem on LeetCode](https://leetcode.com/problems/reverse-nodes-in-even-length-groups/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut a linked list into consecutive groups of sizes 1, 2, 3, and so on (the last group gets whatever is left). Reverse every group that actually has an even number of nodes and return the list.

## Idea

Walk group by group with a pointer `prev` to the node just before the group. Count the group first, because the last group can be shorter than its nominal size and it is the real length that decides. An even group is reversed in place with the usual three-pointer reversal, starting the reversed chain from the node after the group so it stays connected; the group's old first node becomes its tail and the next `prev`.

## Steps

1. `prev = head` (the first group has one node and is never reversed), `size = 2`.
2. While `prev.next` exists, count up to `size` nodes after `prev`; `node` ends on the node after the group.
3. If the count is even, reverse those nodes with `p = node`, then set `prev.next` to the new front and `prev` to the old first node.
4. Otherwise move `prev` forward by the count.
5. Increase `size` and repeat; return `head`.

## Complexity

- **Time:** O(n), each node is counted once and moved at most once.
- **Space:** O(1).
