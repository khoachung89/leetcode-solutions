# 86. Partition List

**Difficulty:** Medium · **Tags:** Linked List, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/partition-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a linked list and a value `x`, rearrange the nodes so that every node with a value below `x` comes before every node with a value of at least `x`. Inside each of the two groups the nodes must keep their original relative order.

## Idea

Instead of moving nodes around inside one list, deal them into **two new lists** while walking the original once: a "before" list for values `< x` and an "after" list for values `>= x`. Appending at a tail keeps the original order inside each group (the partition is *stable*). Finally hang the after list onto the end of the before list.

Dummy heads for both lists mean we never have to special-case an empty group.

```
input  1 -> 4 -> 3 -> 2 -> 5 -> 2,   x = 3
before (dummy) -> 1 -> 2 -> 2
after  (dummy) -> 4 -> 3 -> 5
result 1 -> 2 -> 2 -> 4 -> 3 -> 5
```

One detail matters: the last node of the after list still points to whatever followed it in the input (here the final `2`). Set `afterTail.next = null`, or the result contains a cycle.

## Steps

1. Create dummy nodes `before` and `after`, with tails pointing at them.
2. For each node: append it to `beforeTail` if `val < x`, else to `afterTail`.
3. `afterTail.next = null`; `beforeTail.next = after.next`.
4. Return `before.next`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1): the nodes are relinked, not copied.
