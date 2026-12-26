# 638. Shopping Offers

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Backtracking, Bit Manipulation, Memoization, Bitmask, Knapsack Problem, Complete Knapsack · [Problem on LeetCode](https://leetcode.com/problems/shopping-offers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each item has a unit price, and some bundles sell fixed quantities of several items for a fixed price. Buy exactly the required quantity of every item (never more) as cheaply as possible, using any bundle any number of times.

## Idea

The state is simply "how many of each item do I still need". From a state we can either pay list price for everything left, or apply one bundle that does not overshoot and solve the smaller state. There are at most 6 items with at most 10 units each, so the number of distinct states is small, and memoizing them turns the search into a DP over need vectors (a complete knapsack in several dimensions).

Bundles that cost at least as much as their items at list price can never help, so they are dropped up front.

## Steps

1. Filter out bundles whose price is not below the list price of their contents.
2. `best(need)` = list price of `need`, then for each bundle that fits (`need[i] >= bundle[i]` for all i), try `bundle price + best(need - bundle)`.
3. Cache `best` by the need vector and return `best(needs)`.

## Complexity

- **Time:** O(S · m · n), where S ≤ 11ⁿ is the number of reachable need vectors, m bundles and n items.
- **Space:** O(S) for the memo.
