# 1687. Delivering Boxes from Storage to Ports

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Segment Tree, Queue, Heap (Priority Queue), Prefix Sum, Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/delivering-boxes-from-storage-to-ports/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Boxes must be delivered in their given order by a ship that carries at most `maxBoxes` boxes and `maxWeight` total weight per load. Every load starts and ends at the storage, and moving between two different ports (or between storage and a port) is one trip. Return the fewest trips.

## Idea

Each load is a contiguous block of boxes. Delivering boxes `j+1..i` in one load costs `2 + (number of port changes inside the block)`. With `change[i]` = port changes among boxes `1..i`, that is `2 + change[i] - change[j+1]`, so

`dp[i] = change[i] + 2 + min over allowed j of (dp[j] - change[j+1])`.

The allowed `j` form a sliding window (`i - j <= maxBoxes` and weight of the block `<= maxWeight`) whose both ends only move right. A **monotonic deque** keeps the window's candidates with increasing `dp[j] - change[j+1]`, so the minimum sits at the front.

## Steps

1. Build prefix arrays `weight[i]` and `change[i]` (1-indexed boxes).
2. For `i = 1..n`: push `j = i - 1` onto the back of the deque, first popping candidates whose value is not smaller.
3. Pop from the front while the front `j` breaks the box or weight limit.
4. `dp[i] = value(front) + change[i] + 2`.
5. Return `dp[n]`.

## Complexity

- **Time:** O(n), each index enters and leaves the deque once.
- **Space:** O(n).
