# 2130. Maximum Twin Sum of a Linked List

**Difficulty:** Medium · **Tags:** Linked List, Two Pointers, Stack · [Problem on LeetCode](https://leetcode.com/problems/maximum-twin-sum-of-a-linked-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A linked list has an even number of nodes. Pair the i-th node from the front with the i-th node from the back ("twins") and return the largest sum of a twin pair.

## Idea

Twins are mirror images around the middle. If the second half is reversed, the i-th node of the first half and the i-th node of the reversed second half are exactly twins, so one parallel walk over both halves visits every pair. Finding the middle and reversing both take O(1) extra space.

## Steps

1. Move `slow` one step and `fast` two steps until `fast` falls off; `slow` is now the first node of the second half.
2. Reverse the list starting at `slow`; `prev` becomes the head of the reversed half.
3. Walk `a` from `head` and `b` from `prev` together, keeping the largest `a.val + b.val`.

(Alternatively, push the first half on a stack and pop while walking the second half, at O(n) extra space.)

## Complexity

- **Time:** O(n).
- **Space:** O(1) extra (the list is modified in place).
