# 3562. Maximum Profit from Trading Stocks with Discounts

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/maximum-profit-from-trading-stocks-with-discounts/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Employees form a tree under the CEO. Each may buy one share at today's price and sell at tomorrow's; an employee whose direct boss bought pays half price (rounded down). Spending at most `budget`, maximise the total profit.

## Idea

Whether a node buys affects only its own children's prices, so the state of a subtree needs one extra bit: did the parent buy. For each node and each bit keep a table `best[c]` = most profit in the subtree with spending at most `c` (a knapsack over the subtree). Children are combined by the usual knapsack merge (split the budget between two tables). The node then either skips (its children see "boss did not buy") or buys at the full or half price (its children see "boss bought").

## Steps

1. Build the children lists and a post-order.
2. For a node `u`, merge the children's tables twice: once with their `p = 0` tables (`ifSkip`), once with their `p = 1` tables (`ifBuy`).
3. For `p` in {0, 1}: cost is the full price, or half when `p = 1`; `dp[u][p][c] = max(ifSkip[c], ifBuy[c - cost] + future - cost)`.
4. Return `dp[root][0][budget]`.

## Complexity

- **Time:** O(n · B²), with `B` the budget.
- **Space:** O(n · B).
