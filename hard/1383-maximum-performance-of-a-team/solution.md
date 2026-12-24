# 1383. Maximum Performance of a Team

**Difficulty:** Hard · **Tags:** Array, Greedy, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/maximum-performance-of-a-team/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each engineer has a speed and an efficiency. Pick at most `k` engineers to maximize (sum of their speeds) × (smallest efficiency among them), and return the maximum modulo 10^9 + 7.

## Idea

Fix who has the smallest efficiency in the team. If we process engineers in decreasing order of efficiency, then when engineer `e` is reached, everyone processed so far has efficiency at least `e.efficiency`. With `e` as the minimum, the best team is `e` plus the fastest others among those already seen, up to `k` in total. Keeping the chosen speeds in a min-heap of size `k` (dropping the slowest when it overflows) maintains the best sum as we go.

When the heap drops `e` itself right after adding it, the team considered has a minimum efficiency at least as large as `e`'s, so the product is a lower bound of a real team and never overstates the answer.

The product can reach about 10^18: it fits in a 64-bit integer but not exactly in a JavaScript double, so JS/TS compare products as `BigInt`. The modulo is taken only at the end, after the maximum is known.

## Steps

1. Sort engineers by efficiency, descending.
2. For each engineer: push their speed into a min-heap and add it to `total`; if the heap holds more than `k`, pop the smallest and subtract it.
3. Update `best = max(best, total × efficiency)`.
4. Return `best mod (10^9 + 7)`.

## Complexity

- **Time:** O(n log n) for the sort and the heap operations.
- **Space:** O(n) for the sorted order and the heap.
