# 121. Best Time to Buy and Sell Stock

**Difficulty:** Easy · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a stock's price on each day, choose one day to buy and a later day to sell so the gain is as large as possible. If no gain is possible, the answer is 0.

## Idea

Trying every (buy, sell) pair is O(n²). Fix the selling day instead: if we sell on day `i`, the best choice is to have bought at the lowest price among days `0..i`. So walk through the days once, keeping

- `lowest`: the minimum price seen so far, and
- `best`: the largest `price - lowest` seen so far.

Updating `lowest` before computing the gain on the same day is fine: it only allows buying and selling on the same day, which earns 0 and never beats the starting value of `best`.

This is also a tiny DP: the answer for the first `i + 1` days is the better of the answer for the first `i` days and selling on day `i`.

## Steps

1. Set `lowest = prices[0]` and `best = 0`.
2. For each price: `lowest = min(lowest, price)`, then `best = max(best, price - lowest)`.
3. Return `best`.

## Complexity

- **Time:** O(n), a single pass.
- **Space:** O(1).
