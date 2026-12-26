# 1801. Number of Orders in the Backlog

**Difficulty:** Medium · **Tags:** Array, Heap (Priority Queue), Simulation · [Problem on LeetCode](https://leetcode.com/problems/number-of-orders-in-the-backlog/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Batches of buy and sell orders arrive one after another, each with a price and a quantity. A new batch trades against the best waiting orders of the other side for as long as the prices allow; whatever is left of it waits in the backlog. After all batches, report how many single orders are still waiting, modulo 1e9 + 7.

## Idea

This is a tiny order book. A buy only ever trades with the cheapest waiting sell, and a sell only with the highest waiting buy, so each side needs fast access to its best price: a max-heap for buys and a min-heap for sells. Store each batch as one heap entry `[price, remaining amount]` instead of pushing every single order, and shrink the top entry's amount in place while matching. Every batch is pushed at most once and popped at most once, so the matching loops cost O(n log n) in total even though amounts reach 1e9.

## Steps

1. Keep `buys` (highest price on top) and `sells` (lowest price on top), each holding `[price, amount]`.
2. For a buy batch: while it still has amount and the cheapest sell costs at most its price, trade `min(amount, top amount)`, subtract it from both, and pop the sell entry when it reaches zero. Push any rest onto `buys`.
3. For a sell batch: the same against the highest buy whose price is at least the sell price; push any rest onto `sells`.
4. Sum the remaining amounts of both heaps (use 64-bit integers) and return the sum modulo 1e9 + 7.

## Complexity

- **Time:** O(n log n) for n batches: each loop iteration either finishes the incoming batch or pops a heap entry.
- **Space:** O(n) for the two heaps.
