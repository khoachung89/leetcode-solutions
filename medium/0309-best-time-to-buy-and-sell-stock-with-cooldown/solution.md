# 309. Best Time to Buy and Sell Stock with Cooldown

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given daily prices, make as many buy-then-sell trades as you like (holding at most one share at a time) to maximise profit, with one restriction: the day right after a sale you are not allowed to buy.

## Idea

At the end of each day you are in one of three states: **hold** (you own a share), **sold** (you sold today, so tomorrow is a forced rest) or **rest** (no share and free to buy). Each state's best profit for today depends only on yesterday's three values:

- `sold = hold + price` (sell what you held),
- `hold = max(hold, rest - price)` (keep holding, or buy from a free state; buying right after `sold` is not allowed),
- `rest = max(rest, sold_yesterday)` (stay idle, or finish the cooldown).

This is a small state machine, so three variables replace a whole DP table.

## Steps

1. Start with `hold = -prices[0]`, `sold = 0`, `rest = 0`.
2. For each price `p`: remember `prevSold = sold`, then update `sold`, `hold` and `rest` with the rules above (using yesterday's values).
3. Return `max(sold, rest)`; ending while holding is never better.

## Complexity

- **Time:** O(n), constant work per day.
- **Space:** O(1).
