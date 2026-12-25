# 3508. Implement Router

**Difficulty:** Medium · **Tags:** Array, Hash Table, Binary Search, Design, Queue, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/implement-router/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a packet router with a fixed memory size: it stores packets `(source, destination, timestamp)` in arrival order, rejects exact duplicates, drops the oldest packet when full, forwards (removes and returns) the oldest packet, and counts the stored packets for a destination whose timestamp falls in a given range. Packets arrive with non-decreasing timestamps.

## Idea

Packets leave strictly in arrival order (both on forward and on overflow), so a FIFO queue holds them, and a hash set of `(source, destination, timestamp)` triples catches duplicates.

For `getCount`, notice that the packets of one destination also leave in their arrival order, and their timestamps were appended in non-decreasing order. So each destination keeps an append-only list of timestamps plus a pointer to the first one still stored; removing a packet just moves that pointer. A count over `[startTime, endTime]` is then two binary searches inside the live part of the list.

## Steps

1. `addPacket`: return false if the triple is in the set; if the queue is full, remove the oldest packet; append to the queue, the set and the destination's list.
2. Removing the oldest packet pops the queue, drops it from the set and advances its destination's pointer.
3. `forwardPacket`: return `[]` if the queue is empty, otherwise remove and return the oldest packet.
4. `getCount`: binary search the first timestamp `>= startTime` and the first `> endTime` from the destination's pointer and subtract.

## Complexity

- **Time:** O(1) for add and forward (amortised), O(log m) for getCount.
- **Space:** O(m) for the packets ever added (the per-destination lists only grow).
