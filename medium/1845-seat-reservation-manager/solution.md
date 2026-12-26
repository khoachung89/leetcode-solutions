# 1845. Seat Reservation Manager

**Difficulty:** Medium · **Tags:** Design, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/seat-reservation-manager/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Seats are numbered 1 to `n` and all start free. Design an object that hands out the lowest-numbered free seat on each reservation and takes a seat back when it is released.

## Idea

The obvious solution puts all `n` seats in a min-heap up front, which costs O(n) setup even if only a few seats are ever used. Better: split the free seats into two groups. Seats that were never handed out form a contiguous run `nextSeat, nextSeat + 1, ...`, so a single counter describes them. Seats that were returned are scattered, so they go in a min-heap. Every returned seat was handed out earlier, hence it is smaller than `nextSeat`; so whenever the heap is not empty, its top is the smallest free seat overall. Otherwise the answer is `nextSeat`.

## Steps

1. Constructor: `nextSeat = 1`, `freed` an empty min-heap (no work proportional to `n`).
2. `reserve()`: if `freed` is not empty, pop and return its minimum; otherwise return `nextSeat` and increment it.
3. `unreserve(seat)`: push `seat` onto `freed`.

## Complexity

- **Time:** O(1) constructor, O(log q) per `reserve` / `unreserve`, where q is the number of seats waiting in the heap.
- **Space:** O(q), only the returned seats are stored.
