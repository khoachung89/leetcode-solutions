# 1290. Convert Binary Number in a Linked List to Integer

**Difficulty:** Easy · **Tags:** Linked List, Math · [Problem on LeetCode](https://leetcode.com/problems/convert-binary-number-in-a-linked-list-to-integer/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A singly linked list holds the bits of a binary number, most significant bit first. Return the number's value in decimal.

## Idea

We do not know the length of the list in advance, but we do not need it. Reading bits from the most significant end, each new bit doubles everything read so far and adds itself: `value = value * 2 + bit` (Horner's rule; `value << 1 | bit` is the same thing). One walk down the list gives the answer.

## Steps

1. `value = 0`.
2. For each node from the head: `value = value * 2 + node.val`.
3. Return `value`.

The list has at most 30 nodes, so the value fits in a 32-bit signed integer.

## Complexity

- **Time:** O(n) for n nodes.
- **Space:** O(1).
