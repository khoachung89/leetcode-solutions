# 2816. Double a Number Represented as a Linked List

**Difficulty:** Medium · **Tags:** Linked List, Math, Stack · [Problem on LeetCode](https://leetcode.com/problems/double-a-number-represented-as-a-linked-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A non-negative number is stored in a singly linked list, most significant digit first, without leading zeros. Return the list for twice that number.

## Idea

Doubling one digit gives at most 18, so the carry out of any position is 0 or 1, and it is 1 exactly when that digit is 5 or more. The carry a digit receives therefore depends only on the very next digit, which the list lets us peek at. So one forward pass works: each digit becomes `(2 * digit) % 10`, plus 1 if the next digit is at least 5. If the first digit is at least 5 the result gains a digit, so put a 0 node in front before the pass. No reversal and no stack are needed.

## Steps

1. If `head.val >= 5`, prepend a node with value 0.
2. For every node: `val = (2 * val) % 10 + (next exists and next.val >= 5 ? 1 : 0)`.
3. Return the head.

## Complexity

- **Time:** O(n).
- **Space:** O(1) extra (at most one new node).
