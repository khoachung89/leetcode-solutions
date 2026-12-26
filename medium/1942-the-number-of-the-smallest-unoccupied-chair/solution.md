# 1942. The Number of the Smallest Unoccupied Chair

**Difficulty:** Medium · **Tags:** Array, Hash Table, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/the-number-of-the-smallest-unoccupied-chair/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Guests arrive and leave at given times (all arrival times differ). Each arriving guest takes the lowest-numbered empty chair, and a chair is empty again at the very moment its guest leaves. Report which chair one particular guest sits on.

## Idea

Process guests in order of arrival. Two questions come up at every arrival: "who has left by now?" and "what is the smallest empty chair?". Both are minimum queries over a changing set, so both get a min-heap:

- `busy` holds `(leaving time, chair)` for seated guests; pop from it while the earliest leaving time is at or before the current arrival, and hand those chairs back.
- `free` holds chairs that were used and given back. If it is empty, the guest takes a brand-new chair numbered `nextNew`, because every chair below `nextNew` is either in `free` or occupied.

The counter avoids pre-filling a heap with all `n` chairs.

## Steps

1. Sort guest indexes by arrival time.
2. For each guest `i` in that order: move every chair from `busy` whose leaving time is `<= arrival` into `free`.
3. Take `free`'s minimum if it has one, else `nextNew` (and increment it).
4. If `i` is the target guest, return the chair; otherwise push `(leave, chair)` into `busy`.

## Complexity

- **Time:** O(n log n) for the sort and the heap operations.
- **Space:** O(n) for the heaps.
