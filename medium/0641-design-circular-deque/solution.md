# 641. Design Circular Deque

**Difficulty:** Medium · **Tags:** Array, Linked List, Design, Queue · [Problem on LeetCode](https://leetcode.com/problems/design-circular-deque/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a double-ended queue with a fixed capacity `k`: insert and delete at both the front and the back, peek at both ends, and report whether it is empty or full. Failing operations return `false` (or `-1` for a peek).

## Idea

The same ring buffer as a circular queue ([622](../0622-design-circular-queue/solution.md)), with one extra move: inserting at the front steps `head` one slot *backwards* with wrap-around, `(head - 1 + k) % k`. Deleting at the back needs no index change at all, just `count - 1`, because the back is always derived from `head + count - 1`.

## Steps

1. Store `buf` (length `k`), `head = 0`, `count = 0`.
2. `insertFront(v)`: if full return false; `head = (head - 1 + k) % k`, write `v` there, `count++`.
3. `insertLast(v)`: if full return false; write `v` at `(head + count) % k`, `count++`.
4. `deleteFront()`: if empty return false; `head = (head + 1) % k`, `count--`.
5. `deleteLast()`: if empty return false; `count--`.
6. `getFront()` is `buf[head]`, `getRear()` is `buf[(head + count - 1) % k]`, both `-1` when empty.

## Complexity

- **Time:** O(1) per operation.
- **Space:** O(k) for the buffer.
