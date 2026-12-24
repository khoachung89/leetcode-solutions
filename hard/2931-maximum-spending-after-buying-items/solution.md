# 2931. Maximum Spending After Buying Items

**Difficulty:** Hard · **Tags:** Array, Greedy, Sorting, Heap (Priority Queue), Matrix · [Problem on LeetCode](https://leetcode.com/problems/maximum-spending-after-buying-items/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Several shops each hold a row of items whose prices never increase from left to right. Every day `d = 1, 2, ...` you buy exactly one item, always the rightmost remaining item of some shop, and pay its price times `d`. After all items are bought, return the largest possible total spent.

## Idea

Ignore the shops for a moment. With items bought one per day and the price multiplied by the day number, the total is largest when cheap items get small multipliers and expensive items get large ones (the rearrangement inequality: pairing two sorted sequences in the same order maximises the sum of products). So the ideal is to buy all items in ascending price order.

Is that order allowed? Each shop must sell from its right end, and a row is non-increasing, so its right end is always its cheapest remaining item. Buying globally cheapest first therefore always takes the right end of some shop. The ideal order is feasible, and the answer is simply

`sum over i of sorted[i] · (i + 1)`.

A min-heap holding each shop's rightmost item gives the same order in O(N log m); sorting the flattened items is shorter and just as fast here.

## Steps

1. Flatten all prices into one list and sort it ascending.
2. Return the sum of `price · day`, with days numbered from 1.
3. Use 64-bit integers: the total can reach about `5·10^16`.

## Complexity

- **Time:** O(N log N) with `N = m · n` items.
- **Space:** O(N).
