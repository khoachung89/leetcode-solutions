# 3100. Water Bottles II

**Difficulty:** Medium · **Tags:** Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/water-bottles-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You start with some full bottles. Drinking a bottle leaves an empty one. You may trade `numExchange` empties for one full bottle, but after every trade the price `numExchange` rises by 1. Find the most bottles you can drink.

## Idea

Drinking right away is never worse, and since the price only rises, each trade should happen as soon as it is affordable; there is no benefit in waiting. Simulate: drink everything, then while the empties cover the price, pay it, raise the price, drink the new bottle and gain one empty. The price grows every round, so the loop runs only about `sqrt(2·numBottles)` times.

## Steps

1. `drunk = empty = numBottles`.
2. While `empty >= numExchange`: `empty -= numExchange`, `numExchange += 1`, `drunk += 1`, `empty += 1`.
3. Return `drunk`.

## Complexity

- **Time:** O(sqrt(numBottles)).
- **Space:** O(1).
