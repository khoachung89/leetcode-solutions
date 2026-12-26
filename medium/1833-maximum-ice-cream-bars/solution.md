# 1833. Maximum Ice Cream Bars

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting, Counting Sort · [Problem on LeetCode](https://leetcode.com/problems/maximum-ice-cream-bars/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given item prices and a budget, buy as many items as possible (each at most once, in any order) without spending more than the budget.

## Idea

To maximize the number of items, always buy the cheapest remaining one: swapping any bought item for a cheaper unbought one never costs more, so some optimal basket consists of the k cheapest items. The task asks for counting sort, which works because prices are small positive integers: count how many items have each price, then walk prices upward and buy as many at each price as the budget allows.

## Steps

1. Build `count[price]` for every price up to the maximum.
2. For `price = 1, 2, ...`: stop once `price > coins`; otherwise buy `take = min(count[price], coins / price)` items and subtract `take * price` from `coins`.
3. Return the number of items bought.

## Complexity

- **Time:** O(n + m), where m is the largest price.
- **Space:** O(m) for the counts.
