# 2530. Maximal Score After Applying K Operations

**Difficulty:** Medium · **Tags:** Array, Greedy, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/maximal-score-after-applying-k-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You make exactly `k` moves. A move picks any element, adds its current value to your score, and then shrinks that element to a third of itself, rounded up. Return the largest score you can reach.

## Idea

Each move should take the biggest value available right now. Shrinking an element never makes it larger than it was, so taking a smaller value now can never unlock a bigger value later than the greedy choice would. A max-heap returns the current maximum in O(log n) and lets us push its shrunken version back.

## Steps

1. Put every element into a max-heap.
2. Repeat `k` times: pop the maximum `x`, add it to the score, push `ceil(x / 3)` (computed as `(x + 2) / 3` with integer division).
3. Return the score as a 64-bit integer.

## Complexity

- **Time:** O(n + k log n).
- **Space:** O(n) for the heap.
