# 1744. Can You Eat Your Favorite Candy on Your Favorite Day?

**Difficulty:** Medium · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/can-you-eat-your-favorite-candy-on-your-favorite-day/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Candies are eaten strictly type by type (all of type 0 before any of type 1, and so on), at least one and at most `cap` per day, starting on day 0. For each query (type, day, cap), decide whether some eating schedule lets you eat a candy of that type on that day.

## Idea

Count candies, not days. By the end of day `d` the total eaten can be any number from `d + 1` (one a day) to `(d + 1) * cap` (the maximum every day). The candies of type `t` occupy the positions `pre[t] + 1 .. pre[t + 1]` in the eating order, where `pre` is the prefix sum of the counts. Eating a type-`t` candy on day `d` is possible exactly when these two ranges overlap:

- the slowest pace has not already finished type `t`: `d + 1 <= pre[t + 1]`;
- the fastest pace reaches type `t`: `(d + 1) * cap > pre[t]`.

## Steps

1. Build `pre` with `pre[0] = 0` and `pre[t + 1] = pre[t] + candiesCount[t]`.
2. For each query, answer `d + 1 <= pre[t + 1] and (d + 1) * cap > pre[t]`.

Watch the sizes: the prefix sums reach about 10^10 and `(d + 1) * cap` about 10^18, so use 64-bit integers.

## Complexity

- **Time:** O(n + q).
- **Space:** O(n) for the prefix sums (plus the answer).
