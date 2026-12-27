# 2335. Minimum Amount of Time to Fill Cups

**Difficulty:** Easy · **Tags:** Array, Greedy, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/minimum-amount-of-time-to-fill-cups/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A dispenser fills either two cups of different types or one cup of any type each second. Given how many cups of each of three types are needed, return the fewest seconds to fill them all.

## Idea

Two lower bounds always hold: you fill at most two cups per second, so you need at least `ceil(total / 2)` seconds; and the largest type gets at most one cup per second, so you need at least `max` seconds. Both bounds are reachable:

- If the largest pile is at least the sum of the other two, pair each of the others with it and fill the rest alone: `max` seconds.
- Otherwise, always filling the two largest piles keeps them balanced, so cups are paired until at most one is left: `ceil(total / 2)` seconds.

So the answer is `max(max(amount), ceil(sum(amount) / 2))`. (Simulating with a max-heap gives the same result.)

## Steps

1. Compute `total = sum(amount)` and `largest = max(amount)`.
2. Return `max(largest, (total + 1) // 2)`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
