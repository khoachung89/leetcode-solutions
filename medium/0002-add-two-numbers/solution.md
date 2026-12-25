# 2. Add Two Numbers

**Difficulty:** Medium · **Tags:** Linked List, Math, Recursion · [Problem on LeetCode](https://leetcode.com/problems/add-two-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two non-negative numbers are stored as linked lists of digits, least significant digit first. Return their sum in the same form.

## Idea

Because the lists start at the ones digit, we can add them exactly like column addition on paper: add the two current digits plus the carry, write down `total % 10`, and carry `total // 10` to the next column.

## Steps

1. Create a dummy head and a `tail` pointer to append to.
2. While either list has nodes left or the carry is non-zero:
   - `total = carry + (l1 digit or 0) + (l2 digit or 0)`, advancing each list that still has nodes.
   - Append a node with `total % 10`, set `carry = total // 10`.
3. Return `dummy.next`.

Looping while `carry` is non-zero handles a final extra digit, e.g. `5 + 5 = 10`.

## Complexity

- **Time:** O(max(m, n)) for lists of length m and n.
- **Space:** O(max(m, n)) for the result list (O(1) extra besides the output).
