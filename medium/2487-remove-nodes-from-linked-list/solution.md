# 2487. Remove Nodes From Linked List

**Difficulty:** Medium · **Tags:** Linked List, Stack, Recursion, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/remove-nodes-from-linked-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Delete every node of a singly linked list that has some strictly larger value somewhere after it, and return the head of what is left.

## Idea
A node stays exactly when its value is at least the maximum of everything to its right. "Everything to the right" is awkward in a singly linked list, but trivial after reversing it: then it becomes "everything seen so far", a running maximum. So reverse the list, keep each node whose value is not below the last kept node (which holds the running maximum), and reverse the survivors back. The kept values form a non-increasing sequence, the same thing a monotonic stack would build, but with O(1) extra space.

## Steps
1. Reverse the list.
2. Keep its first node (the original tail always survives). Walk on; when a node's value is `>=` the last kept value, link it after the last kept node.
3. Cut the chain after the last kept node and reverse it back.
4. Return the new head.

## Complexity
- **Time:** O(n), three linear passes.
- **Space:** O(1) extra; the nodes are relinked in place.
