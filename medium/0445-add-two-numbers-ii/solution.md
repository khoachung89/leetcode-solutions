# 445. Add Two Numbers II

**Difficulty:** Medium · **Tags:** Linked List, Math, Stack · [Problem on LeetCode](https://leetcode.com/problems/add-two-numbers-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two non-negative numbers are stored as linked lists of digits with the **most** significant digit first. Return their sum as a list in the same order, without reversing the input lists.

## Idea

Addition runs from the last digit to the first, but a singly linked list only walks forward. A stack reverses the order for us: push every digit, then pop them in pairs, from the least significant up, carrying as usual. The sum's digits come out last-to-first, so we prepend each new node to the front of the result; that leaves the result in most-significant-first order without a final reverse.

## Steps

1. Push the digits of each list onto its own stack.
2. While either stack is non-empty or there is a carry: pop a digit from each (0 if empty), add with the carry, compute the new digit and carry.
3. Create a node with the digit whose `next` is the current head, and make it the head.
4. Return the head.

## Complexity

- **Time:** O(m + n).
- **Space:** O(m + n) for the stacks (plus the output list).
