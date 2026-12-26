# 1475. Final Prices With a Special Discount in a Shop

**Difficulty:** Easy · **Tags:** Array, Stack, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/final-prices-with-a-special-discount-in-a-shop/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each item's price is reduced by the price of the nearest item to its right whose price is less than or equal to it (no reduction if there is none). Return the prices after the reductions.

## Idea

This is a "next smaller or equal element" question. Keep a stack of items that have not found their discount yet. Their prices strictly increase from bottom to top, because any item that is not above a newer one would already have been resolved. When a new price arrives, it is the answer for every stacked item whose price is at least as large, and those are exactly the items on top of the stack.

## Steps

1. Copy `prices` into `ans`; start with an empty stack of indexes.
2. For each index `j` with price `p`: while the top of the stack has a price `>= p`, pop it and subtract `p` from its answer.
3. Push `j`.
4. Items left on the stack never get a discount and keep their price.

## Complexity

- **Time:** O(n), each index is pushed and popped at most once.
- **Space:** O(n) for the stack.
