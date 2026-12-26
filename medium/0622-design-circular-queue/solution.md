# 622. Design Circular Queue

**Difficulty:** Medium · **Tags:** Array, Linked List, Design, Queue · [Problem on LeetCode](https://leetcode.com/problems/design-circular-queue/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a FIFO queue with a fixed capacity `k` on top of a fixed block of memory: add at the back, remove from the front, peek at both ends, and report whether it is empty or full. Failing operations return `false` (or `-1` for a peek).

## Idea

Use an array of size `k` as a ring. Instead of shifting elements when the front leaves, move the front index forward and wrap it with `% k`. Keeping a `count` next to the `head` index removes the classic ambiguity of "head == tail" (empty or full?): the next free slot is `(head + count) % k` and the last element is `(head + count - 1) % k`.

## Steps

1. Store `buf` (length `k`), `head = 0`, `count = 0`.
2. `enQueue(v)`: if `count == k` return false; write `v` at `(head + count) % k`, increase `count`.
3. `deQueue()`: if `count == 0` return false; move `head` to `(head + 1) % k`, decrease `count`.
4. `Front()` is `buf[head]`, `Rear()` is `buf[(head + count - 1) % k]`, both `-1` when empty.
5. `isEmpty()` is `count == 0`, `isFull()` is `count == k`.

## Complexity

- **Time:** O(1) per operation.
- **Space:** O(k) for the buffer.
