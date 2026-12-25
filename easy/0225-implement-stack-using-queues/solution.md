# 225. Implement Stack using Queues

**Difficulty:** Easy · **Tags:** Stack, Design, Queue · [Problem on LeetCode](https://leetcode.com/problems/implement-stack-using-queues/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a last-in-first-out stack (push, pop, top, empty) while using only first-in-first-out queue operations: add at the back, remove or look at the front, size and emptiness.

## Idea

A queue hands items out in arrival order, a stack in reverse arrival order. We can make the two agree by keeping the queue in "stack order" at all times: the newest item at the front.

When a new item arrives at the back, the queue holds `k` older items in front of it, already in stack order. Taking each of those `k` items from the front and adding it again at the back moves them behind the new item without changing their relative order. Now the new item is at the front, so `pop` and `top` are plain queue front operations.

The work moves into `push` (O(n)); every other operation is O(1). The opposite choice (cheap push, expensive pop) also works, but this one keeps `top` trivial.

## Steps

1. Keep one queue `q`.
2. `push(x)`: add `x` at the back, then repeat `size - 1` times: remove the front item and add it at the back.
3. `pop()`: remove and return the front item.
4. `top()`: return the front item.
5. `empty()`: the queue is empty.

## Complexity

- **Time:** O(n) for `push`, O(1) for `pop`, `top` and `empty`.
- **Space:** O(n) for the n stored items.
