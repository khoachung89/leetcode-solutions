# 901. Online Stock Span

**Difficulty:** Medium · **Tags:** Stack, Design, Monotonic Stack, Data Stream · [Problem on LeetCode](https://leetcode.com/problems/online-stock-span/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Prices arrive one per day. After each new price, report how many consecutive days, ending today and going backwards, had a price no higher than today's.

## Idea

When today's price `p` beats an earlier day, that earlier day can never be the "wall" that stops a later span: any later price that would stop there is stopped by `p` first or passes both. So we can merge a beaten day into today. Keep a stack of `(price, span)` with prices strictly decreasing; each entry stands for itself plus every day it absorbed. A new price pops all entries with price `<= p` and adds up their spans.

## Steps

1. Keep a stack of pairs `(price, span)`.
2. `next(p)`: start with `span = 1`.
3. While the top price is `<= p`, pop it and add its span to `span`.
4. Push `(p, span)` and return `span`.

## Complexity

- **Time:** O(1) amortized per call: every price is pushed once and popped at most once.
- **Space:** O(n) for the stack in the worst case (falling prices).
