# 2412. Minimum Money Required Before Transactions

**Difficulty:** Hard · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-money-required-before-transactions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each transaction needs at least `cost` money in hand, takes `cost`, then gives back `cashback`. Find the smallest starting amount that lets us finish all transactions in **every** possible order.

## Idea

The worst order runs all losing transactions (cost above cashback) first, draining `L`, the sum of their losses, and then hits the transaction that needs the most money at that moment. If that last transaction is a losing one, its own loss is already inside `L`, so we need `L - (cost - cashback) + cost = L + cashback`. If it is a non-losing one, we need `L + cost`. So the answer is `L` plus the largest of `min(cost, cashback)` over all transactions, which is `cashback` for losers and `cost` for the others.

## Steps

1. Sum `L` over transactions with `cost > cashback` of `cost - cashback`.
2. Track `extra = max(min(cost, cashback))` over all transactions.
3. Return `L + extra` (use 64-bit integers).

## Complexity

- **Time:** O(n).
- **Space:** O(1).
