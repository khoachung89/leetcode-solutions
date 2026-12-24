# 141. Linked List Cycle

**Difficulty:** Easy · **Tags:** Hash Table, Linked List, Two Pointers, Floyd's Cycle Finding Algorithm · [Problem on LeetCode](https://leetcode.com/problems/linked-list-cycle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether following `next` pointers from the head ever comes back to a node already visited, i.e. whether the list contains a loop.

Tests write the list as `[values, pos]`: the harness builds the list and links its tail to the node at index `pos` (`-1` means no loop).

## Idea

Remembering every visited node in a hash set works, with O(n) memory. Floyd's trick needs none: move a `slow` pointer one step and a `fast` pointer two steps at a time. Without a loop, `fast` reaches the end. With a loop, both pointers end up circling inside it, and each round the gap between them (measured along the loop) shrinks by exactly one, so `fast` must land on `slow` and cannot jump over it.

## Steps

1. `slow = fast = head`.
2. While `fast` and `fast.next` exist: move `slow` one step, `fast` two steps; if they are the same node, return true.
3. Return false.

Compare nodes by identity, not by value: different nodes can hold equal values.

## Complexity

- **Time:** O(n). Once `slow` enters the loop, `fast` catches it within one lap.
- **Space:** O(1).
