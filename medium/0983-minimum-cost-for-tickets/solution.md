# 983. Minimum Cost For Tickets

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-for-tickets/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You will travel on given days of one year (sorted, distinct, between 1 and 365). Passes valid for 1, 7 or 30 consecutive days cost `costs[0]`, `costs[1]`, `costs[2]`. Find the minimum total cost so that every travel day is covered.

## Idea

Let `dp[d]` be the cheapest way to cover all travel days up to day `d`. On a day without travel nothing new is needed, so `dp[d] = dp[d - 1]`. On a travel day, look at the pass that covers day `d` and was bought last. We may assume it ends exactly on day `d`: no travel day after `d` matters for `dp[d]`, so sliding that pass's window to end at `d` still covers day `d` and only gains earlier days. Then the days before its window must be covered by the rest:

- 1-day pass: `dp[d - 1] + costs[0]`
- 7-day pass: `dp[d - 7] + costs[1]`
- 30-day pass: `dp[d - 30] + costs[2]`

with indexes below 0 clamped to 0 (`dp[0] = 0`). Take the minimum. The answer is `dp[lastDay]`.

Note that a longer pass can be cheaper than a shorter one, which the minimum handles automatically.

## Steps

1. `dp` of size `lastDay + 1`, all 0; put the travel days in a set.
2. For `d = 1 .. lastDay`: copy `dp[d-1]` on a free day, otherwise take the minimum of the three options.
3. Return `dp[lastDay]`.

## Complexity

- **Time:** O(D) with D = last travel day ≤ 365.
- **Space:** O(D).
