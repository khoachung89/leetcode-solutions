# 2208. Minimum Operations to Halve Array Sum

**Difficulty:** Medium · **Tags:** Array, Greedy, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-halve-array-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation picks a number of the array (a halved one too) and halves it, fractions allowed. Find the fewest operations that bring the total down by at least half.

## Idea

Halving `x` lowers the sum by `x / 2`, so each operation should take the largest number available: that gives the biggest drop now, and it never hurts later, because any plan that halves a smaller number can swap it for the larger one without losing anything. A max-heap gives the current largest number in O(log n).

Keep a running total of what has been removed and stop once it reaches half of the original sum. Values stay exact enough in double precision because every step only divides by 2.

## Steps

1. Put every number in a max-heap; let `target = sum / 2`.
2. While `removed < target`: take the maximum `x`, add `x / 2` to `removed`, push `x / 2` back, count one operation.
3. Return the count.

## Complexity

- **Time:** O(n log n): the answer is at most about n operations (halving every original number once already removes half), each costing O(log n).
- **Space:** O(n) for the heap.
