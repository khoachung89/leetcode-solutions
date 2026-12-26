# 714. Best Time to Buy and Sell Stock with Transaction Fee

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given daily prices and a fixed fee charged per completed trade (buy plus sell), find the largest total profit from as many trades as you like, holding at most one share at a time.

## Idea

At the end of any day you are in one of two states: holding no share (`cash`) or holding one (`hold`). Track the best profit for each state:

- `cash` today: keep yesterday's `cash`, or sell the held share at today's price and pay the fee.
- `hold` today: keep yesterday's `hold`, or buy today out of `cash`.

The fee is paid once per trade, at the sale. Using the already-updated `cash` when computing `hold` is safe: it would mean selling and buying back on the same day, which only costs a fee and never helps.

## Steps

1. Start with `cash = 0` and `hold = -prices[0]`.
2. For each later price `p`: `cash = max(cash, hold + p - fee)`, then `hold = max(hold, cash - p)`.
3. Return `cash` (ending with a share in hand is never better).

## Complexity

- **Time:** O(n).
- **Space:** O(1).
