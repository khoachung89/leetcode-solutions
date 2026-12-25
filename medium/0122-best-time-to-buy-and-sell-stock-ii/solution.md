# 122. Best Time to Buy and Sell Stock II

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Daily stock prices are given, and now we may trade as often as we like, holding at most one share at any moment (buying and selling on the same day is allowed). Return the largest total gain.

## Idea

Any trade from day `a` to day `b` earns `prices[b] - prices[a]`, which equals the sum of the daily changes between them. Splitting a long trade into one-day trades gives the same money when every day in between rises, and more money when some day falls (we simply skip that day).

So the best strategy is to take every rising day and skip every falling one: the answer is the sum of all positive differences `prices[i] - prices[i-1]`. In chart terms, we collect every upward segment of the price line.

Equivalent DP view: keep two states per day, "holding a share" and "not holding", and update both from the previous day. The greedy sum is that DP with the states collapsed.

## Steps

1. Set `profit = 0`.
2. For each `i` from 1 to `n - 1`, if `prices[i] > prices[i-1]`, add the difference to `profit`.
3. Return `profit`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
