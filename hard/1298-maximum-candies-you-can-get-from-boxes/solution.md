# 1298. Maximum Candies You Can Get from Boxes

**Difficulty:** Hard · **Tags:** Array, Breadth-First Search, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/maximum-candies-you-can-get-from-boxes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Boxes may be open or locked; each holds candies, keys to other boxes and other boxes. Starting from some boxes in hand, open whatever you can, use the keys and boxes you find, and return the total candies you can collect.

## Idea

A box can be opened exactly when two independent conditions both hold: we **hold** it, and it is **unlockable** (open from the start or we found its key). The two conditions can become true in either order:

- we find a box first and its key later, or
- we find a key first and the box later.

So whenever either condition turns true for a box, check the other one. Opening is never harmful (it only adds candies, keys and boxes), so we simply open every box that becomes openable; the order does not matter. A queue (BFS) holds boxes ready to open, and an `opened` flag makes sure each box is opened once.

## Steps

1. Keep three flags per box: `hasBox`, `canOpen` (initially `status == 1`), `opened`.
2. `tryOpen(b)`: if `hasBox[b]` and `canOpen[b]` and not `opened[b]`, mark it opened and enqueue it.
3. Mark the initial boxes as held and call `tryOpen` on each.
4. Pop a box: add its candies; for each key `k`, set `canOpen[k]` and `tryOpen(k)`; for each inner box, set `hasBox` and `tryOpen`.
5. When the queue is empty, return the total.

## Complexity

- **Time:** O(n + total keys + total contained boxes): each box is opened once and each list is read once.
- **Space:** O(n) for the flags and the queue.
