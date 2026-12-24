# 3768. Minimum Inversion Count in Subarrays of Fixed Length

**Difficulty:** Hard · **Tags:** Array, Segment Tree, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/minimum-inversion-count-in-subarrays-of-fixed-length/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all windows of exactly `k` consecutive elements, find the one with the fewest inversions (pairs where an earlier value is larger than a later one) and return that count.

## Idea

Counting inversions of each window from scratch costs O(k log k) per window. Instead, keep the current window's values in a Fenwick tree indexed by value rank and update the inversion count as the window slides:

- When the leftmost value `x` leaves, it stops forming inversions with every later value in the window that is smaller than `x`.
- When a new value `y` enters on the right, it forms a new inversion with every earlier value in the window that is larger than `y`.

Both counts are a prefix query on the tree. Values can be up to 10^9, so they are first compressed to ranks `1..m`.

## Steps

1. Compress the values to ranks.
2. Insert the first `k` ranks one by one; each new value adds the number of already inserted values greater than it.
3. For each next position: remove the outgoing value, subtract the number of remaining values smaller than it, then add the number of values greater than the incoming one and insert it.
4. Track the minimum count over all windows.

The count can reach about k²/2, so it needs a 64-bit integer.

## Complexity

- **Time:** O(n log n) for sorting plus a constant number of Fenwick operations per step.
- **Space:** O(n) for the ranks and the tree.
