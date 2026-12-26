# 1352. Product of the Last K Numbers

**Difficulty:** Medium · **Tags:** Array, Math, Design, Data Stream, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/product-of-the-last-k-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a class that receives a stream of non-negative integers and, at any moment, answers the product of the most recent `k` of them.

## Idea

This is the multiplicative version of prefix sums: keep running products, and the product of the last `k` values is the newest running product divided by the one `k` steps earlier. Division breaks on zero, so we restart the running products whenever a zero arrives. If a query reaches further back than the numbers added since that restart, the window contains the zero and the answer is 0.

## Steps

1. Keep a list `prefix` that starts as `[1]`.
2. `add(num)`: if `num` is 0, reset `prefix` to `[1]`; otherwise append `prefix[-1] * num`.
3. `getProduct(k)`: if `k >= len(prefix)`, return 0; otherwise return `prefix[-1] / prefix[-1 - k]`.

The problem guarantees that the product of any run without a zero fits in 32 bits, so the running products stay small (C# keeps them as `long` anyway).

## Complexity

- **Time:** O(1) per `add` and per `getProduct`.
- **Space:** O(n) for the stored products.
