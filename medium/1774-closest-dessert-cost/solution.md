# 1774. Closest Dessert Cost

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Backtracking, Knapsack Problem, Mixed Knapsack · [Problem on LeetCode](https://leetcode.com/problems/closest-dessert-cost/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A dessert is exactly one base plus, for each topping type, zero, one or two portions of it. Find the total cost closest to a target; on a tie, report the cheaper total.

## Idea

There are at most 10 topping types, each with three choices, so one base has at most 3^10 = 59049 combinations: small enough to enumerate. A depth-first search decides the toppings one by one. Because every topping cost is positive, the running cost only grows along a branch; once it reaches the target, adding anything else moves it further away, so that branch can stop.

## Steps

1. Start `best` at the first base cost.
2. For every base, run `dfs(i, cur)`: compare `cur` with `best` (smaller distance to the target wins, the smaller cost breaks ties).
3. Stop if every topping has been decided or `cur >= target`.
4. Otherwise recurse with 0, 1 and 2 portions of topping `i`.
5. Return `best`.

## Complexity

- **Time:** O(n · 3^m) in the worst case, n bases and m toppings (about 600,000 states).
- **Space:** O(m) for the recursion.
