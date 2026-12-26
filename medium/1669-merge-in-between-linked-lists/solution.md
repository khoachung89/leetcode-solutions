# 1669. Merge In Between Linked Lists

**Difficulty:** Medium · **Tags:** Linked List · [Problem on LeetCode](https://leetcode.com/problems/merge-in-between-linked-lists/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut out the nodes at positions `a` through `b` of the first list and put the whole second list in the gap, then return the head of the first list.

## Idea

A splice only needs two anchors in the first list: the node just before the cut (index `a - 1`) and the node just after it (index `b + 1`). Point the first anchor at the head of the second list, walk to the tail of the second list, and point that tail at the second anchor. The removed nodes simply become unreachable. Since `a` is at least 1, the head never changes.

## Steps

1. Walk `a - 1` steps from the head to reach `before`.
2. From `before`, walk `b - a + 2` more steps to reach `after` (index `b + 1`).
3. Set `before.next = list2`.
4. Walk to the last node of `list2` and set its `next` to `after`.
5. Return `list1`.

## Complexity

- **Time:** O(n + m) for list lengths n and m: one walk to index `b + 1` and one walk along the second list.
- **Space:** O(1); nodes are relinked, not copied.
