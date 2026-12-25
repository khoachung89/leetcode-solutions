# 2807. Insert Greatest Common Divisors in Linked List

**Difficulty:** Medium · **Tags:** Linked List, Math, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/insert-greatest-common-divisors-in-linked-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Between every two neighbouring nodes of a singly linked list, add a new node whose value is the greatest common divisor of those two neighbours, and return the head.

## Idea

Walk the original pairs once. For the current node and its successor, compute their GCD with Euclid's algorithm, create a node holding it that points at the successor, and link the current node to it. Then move straight to the old successor, so the freshly inserted node is never treated as part of a pair.

## Steps

1. Start at `head`.
2. While the node has a successor `nxt`: set `node.next = new ListNode(gcd(node.val, nxt.val), nxt)` and move to `nxt`.
3. Return `head`.

## Complexity

- **Time:** O(n log V): one GCD per pair, each taking O(log V) steps for values up to V.
- **Space:** O(1) besides the n - 1 new nodes that are part of the answer.
