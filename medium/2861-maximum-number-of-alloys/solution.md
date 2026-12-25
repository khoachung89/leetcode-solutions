# 2861. Maximum Number of Alloys

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-alloys/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Several machines each turn a fixed recipe of `n` metals into one alloy. We own some stock of every metal and can buy more at a price per unit within a budget. All alloys must come from a single machine. Find the largest number of alloys we can make.

## Idea

For one machine, "can we make `x` alloys?" is monotone: if `x` is affordable so is every smaller number. The check itself is easy: for each metal buy `max(0, need·x - stock)` units and compare the total cost with the budget. So binary search the largest affordable `x` for each machine and keep the best.

An upper bound for `x`: every recipe uses at least one unit of each metal, so `x` can never exceed `min(stock) + budget`. Starting each search at the best answer so far trims the range a little.

Costs grow large (around 10^14 before we stop), so C# uses `long`; in JS/TS we stop summing as soon as the budget is passed, which keeps the numbers exact.

## Steps

1. `hi = min(stock) + budget`, `best = 0`.
2. For each recipe, binary search `x` in `[best, hi]` with the check "total purchase cost of `x` alloys `<= budget`".
3. Keep the largest `x` found.

## Complexity

- **Time:** O(k · n · log(min(stock) + budget)).
- **Space:** O(1) extra.
