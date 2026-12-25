# 3946. Maximum Number of Items From Sale I

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-items-from-sale-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Each item type has a factor and a price, and any number of copies can be bought within a budget. Buying at least one copy of type `i` also brings one free copy of every other type whose factor is a multiple of `factor_i` (only once per bought type). Maximise the number of copies taken home, bought plus free.

## Idea
Split what a type is worth into two kinds of purchases:
- its **first copy**: price `p_i`, worth `gain_i = 1 + (number of other types whose factor is a multiple of factor_i)`;
- every **further copy**: price `p_i`, worth exactly 1.

First copies are a classic 0/1 knapsack (budget at most 1500, at most 1000 types). Further copies are all worth 1, so they should all be of the **cheapest** type. That type may not have its first copy in the knapsack, but this does not matter: if a solution buys "further" copies of a type without its first copy, calling one of them the first copy only adds the bonus. So the relaxed model (cheapest plain copies always allowed) has the same optimum as the real one.

`gain_i` is a count over multiples: with `cnt[v]` = number of types with factor `v`, `gain_i = cnt[f] + cnt[2f] + cnt[3f] + ...` (this includes type `i` itself, which is the `1`). The harmonic sum makes this O(F log F) for factors up to `F`.

The answer is `max over c of dp[c] + (budget - c) / cheapest`, where `dp[c]` is the best knapsack value with cost at most `c`.

## Steps
1. Count factors, find the cheapest price.
2. For each type compute `gain` by summing `cnt` over the multiples of its factor.
3. 0/1 knapsack over the budget with weight `price` and value `gain`.
4. Return the best `dp[c] + floor((budget - c) / cheapest)`.

## Complexity
- **Time:** O(n·B + F log F) with `B` the budget and `F` the largest factor.
- **Space:** O(B + F).
