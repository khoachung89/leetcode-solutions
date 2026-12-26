# 143. Reorder List

**Difficulty:** Medium · **Tags:** Linked List, Two Pointers, Stack, Recursion · [Problem on LeetCode](https://leetcode.com/problems/reorder-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rearrange a singly linked list in place so that nodes alternate from the front and the back: first, last, second, second-to-last, and so on. Only links may change, not node values.

## Idea

The new order interleaves the first half (in order) with the second half read backwards. A singly linked list cannot be walked backwards, but we can make the second half walk forward in reverse by reversing it. That splits the job into three classic list routines:

1. Find the middle with slow/fast pointers.
2. Reverse the second half.
3. Merge the two halves by alternating nodes.

## Steps

1. If the list has fewer than two nodes, there is nothing to do.
2. Move `slow` one step and `fast` two steps while `fast` has two more nodes; `slow` ends at the last node of the first half (the first half gets the extra node for odd lengths).
3. Detach `slow.next` and reverse that part.
4. Walk both halves together, splicing one node of the reversed half after each node of the first half.

## Complexity

- **Time:** O(n), each step is a single pass.
- **Space:** O(1) extra (pushing all nodes into an array or stack also works, at O(n) space).
