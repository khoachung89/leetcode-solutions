# 188. Best Time to Buy and Sell Stock IV

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given daily prices and a limit `k`, find the largest profit from at most `k` buy-then-sell trades, holding at most one share at a time.

## Idea

This generalises problem 123 (two trades). Track the best cash balance after each step of the plan: `buy[j]` is the best balance right after the j-th purchase, `sell[j]` right after the j-th sale. Each day, every state either stays as it was or is reached from the previous state using today's price:

- `buy[j] = max(buy[j], sell[j-1] - p)`
- `sell[j] = max(sell[j], buy[j] + p)`

Updating in place within one day is safe: using a value already updated today amounts to buying and selling on the same day, which earns 0 and never beats a real plan.

If `2k >= n`, the limit can never be reached (a trade needs two different days), so the answer is just the sum of all positive day-to-day changes, as in problem 122. This shortcut also keeps the DP from doing useless O(n·k) work when `k` is huge.

## Steps

1. If there are fewer than 2 prices or `k == 0`, return 0.
2. If `2k >= n`, return the sum of `max(0, prices[i] - prices[i-1])`.
3. Set `buy[j] = -prices[0]` and `sell[j] = 0` for all `j` (`sell[0] = 0` stays fixed).
4. For each later price `p`, for `j = 1..k`, apply the two updates above.
5. Return `sell[k]`.

## Complexity

- **Time:** O(n·k) (or O(n) with the shortcut).
- **Space:** O(k).
