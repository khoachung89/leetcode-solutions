# 3652. Best Time to Buy and Sell Stock using Strategy

**Difficulty:** Medium · **Tags:** Array, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-using-strategy/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each day has a price and an action (-1 buy, 0 hold, 1 sell); the profit is the sum of action times price. You may rewrite one block of exactly `k` consecutive days (k even) so its first half holds and its second half sells, or leave everything as is. Return the largest profit.

## Idea

Rewriting window `[l, l+k)` removes that window's original contribution and adds the prices of its second half. With prefix sums of prices and of `strategy[i] * prices[i]`, the gain of every window is O(1):
`gain(l) = (P[l+k] - P[l+k/2]) - (S[l+k] - S[l])`. The answer is the original profit plus the best gain, never below 0 (no rewrite).

## Steps

1. Build prefix sums `pp` of prices and `ps` of `strategy[i] * prices[i]`.
2. For each start `l` from 0 to `n - k`, compute the gain above and keep the maximum (starting from 0).
3. Return `ps[n] + best`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the prefix sums.
