# 2034. Stock Price Fluctuation

**Difficulty:** Medium · **Tags:** Hash Table, Design, Heap (Priority Queue), Data Stream, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/stock-price-fluctuation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a `StockPrice` class that receives `(timestamp, price)` records out of order, where a later record for the same timestamp corrects the earlier one. It must report the price at the newest timestamp, and the highest and lowest prices among the current (corrected) records.

## Idea

A hash map `timestamp -> price` always holds the truth, and tracking the largest timestamp seen answers `current()` directly. For the max and min we would like a heap, but a correction would require deleting an arbitrary old entry. Instead we use **lazy deletion**: every update pushes `(price, timestamp)` into a max heap and a min heap, and old entries stay. When asked for the max (or min), we look at the top; if its price no longer matches the map's price for that timestamp, it is stale, so we pop it and look again. Each pushed entry is popped at most once, so the cost is amortised.

(An ordered multiset of prices would also work: remove the old price and insert the new one on each correction.)

## Steps

1. `update(t, p)`: set `prices[t] = p`, `latest = max(latest, t)`, push `(p, t)` into both heaps.
2. `current()`: return `prices[latest]`.
3. `maximum()`: while the max heap's top `(p, t)` has `prices[t] != p`, pop it; return the top's price.
4. `minimum()`: the same with the min heap.

## Complexity

- **Time:** O(log n) amortised per operation; each entry is pushed once and popped at most once per heap.
- **Space:** O(n) for the map and the heaps, where n is the number of updates.
