# 123. Best Time to Buy and Sell Stock III

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given daily stock prices, find the largest total profit you can make with at most two complete buy-then-sell trades, never holding more than one share at a time.

## Idea

Walk through the days once and keep the best possible cash balance for each stage of the plan:

- `buy1`: after the first purchase (a negative number: minus the price paid);
- `sell1`: after closing the first trade;
- `buy2`: after the second purchase, which can spend the profit from the first trade;
- `sell2`: after closing the second trade.

Each stage only depends on the stage before it, so on every day each value is either kept (do nothing today) or improved by taking that action at today's price. Updating them in order on the same day is safe: buying and selling on the same day just gives a zero-profit trade, which never beats the right answer.

"At most two" comes for free: `sell2` is never below `sell1` because the second trade can be a zero-profit buy-and-sell on the same day.

## Steps

1. Set `buy1 = buy2 = -prices[0]` and `sell1 = sell2 = 0`.
2. For each later price `p`:
   - `buy1 = max(buy1, -p)`
   - `sell1 = max(sell1, buy1 + p)`
   - `buy2 = max(buy2, sell1 - p)`
   - `sell2 = max(sell2, buy2 + p)`
3. Return `sell2`.

## Complexity

- **Time:** O(n), one pass over the prices.
- **Space:** O(1), four numbers.
