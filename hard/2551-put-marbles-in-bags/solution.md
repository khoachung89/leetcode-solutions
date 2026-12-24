# 2551. Put Marbles in Bags

**Difficulty:** Hard · **Tags:** Array, Greedy, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/put-marbles-in-bags/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split a row of marble weights into exactly `k` non-empty contiguous bags. A bag scores the weight of its first marble plus the weight of its last marble, and a distribution scores the sum over its bags. Return the gap between the best and the worst possible total.

## Idea

Every distribution always includes `weights[0]` and `weights[n-1]`. Beyond that, each of the `k - 1` cuts, placed between positions `i` and `i + 1`, adds exactly `weights[i] + weights[i + 1]` (the end of one bag and the start of the next). So a distribution is just a choice of `k - 1` distinct cut positions, and its score is the fixed part plus the sum of the chosen pair sums. The maximum takes the `k - 1` largest pair sums, the minimum the `k - 1` smallest; the fixed part cancels in the difference.

## Steps

1. Build `pairs[i] = weights[i] + weights[i + 1]` for every adjacent pair.
2. Sort `pairs`.
3. Return the sum of the `k - 1` largest minus the sum of the `k - 1` smallest (0 when `k = 1`).

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the pair sums.
