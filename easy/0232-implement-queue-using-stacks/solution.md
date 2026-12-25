# 232. Implement Queue using Stacks

**Difficulty:** Easy · **Tags:** Stack, Design, Queue · [Problem on LeetCode](https://leetcode.com/problems/implement-queue-using-stacks/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a first-in-first-out queue (push, pop, peek, empty) out of stacks, using only stack operations: push on top, look at or remove the top, size and emptiness. The follow-up asks for amortized O(1) per operation.

## Idea

Pouring one stack into another reverses its order. If the newest item was on top of the first stack, the oldest item ends up on top of the second one, which is exactly the item a queue must hand out next.

Use two stacks:

- `inbox` takes every `push`;
- `outbox` serves `pop` and `peek`, oldest item on top.

The key rule: refill `outbox` from `inbox` **only when `outbox` is empty**. Items already in `outbox` are older than anything in `inbox`, so pouring early would bury them under newer items and break the order.

With that rule each item is pushed to `inbox` once, moved to `outbox` once and popped once. A single `pop` may move many items, but over any sequence of operations the total work is O(number of operations), so every operation is amortized O(1).

## Steps

1. `push(x)`: push `x` onto `inbox`.
2. `shift()`: if `outbox` is empty, pop every item of `inbox` and push it onto `outbox`.
3. `pop()`: `shift()`, then pop `outbox`.
4. `peek()`: `shift()`, then return the top of `outbox`.
5. `empty()`: both stacks are empty.

## Complexity

- **Time:** amortized O(1) per operation (a single `pop` or `peek` can be O(n)).
- **Space:** O(n) for the n stored items.
