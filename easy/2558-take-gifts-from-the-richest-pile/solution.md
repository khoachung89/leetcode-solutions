# 2558. Take Gifts From the Richest Pile

**Difficulty:** Easy · **Tags:** Array, Heap (Priority Queue), Simulation · [Problem on LeetCode](https://leetcode.com/problems/take-gifts-from-the-richest-pile/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are several piles of gifts. For `k` rounds, pick the biggest pile and shrink it to the integer square root of its size. Report how many gifts remain in total afterwards.

## Idea

Every round needs the current maximum and then changes only that one value. A max-heap gives the maximum in O(1) and restores order after the change in O(log n), so the simulation is cheap. Once the biggest pile has size 1, every pile is 1 and further rounds change nothing, so we can stop early.

## Steps

1. Put all pile sizes into a max-heap.
2. Repeat `k` times: read the top; if it is at most 1, stop; otherwise replace it with `floor(sqrt(top))` and restore the heap.
3. Return the sum of the heap (use a 64-bit total: piles can reach 10^9 each).

The integer square root is computed exactly (`isqrt`, or a floating sqrt corrected by one step in either direction).

## Complexity

- **Time:** O(n + k log n): heapify, then one heap update per round.
- **Space:** O(n) for the heap.
