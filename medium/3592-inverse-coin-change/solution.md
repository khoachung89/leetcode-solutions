# 3592. Inverse Coin Change

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/inverse-coin-change/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For amounts `1..n` you are told how many ways each amount can be paid with an unknown set of coin values (unlimited supply). Recover the coin values in increasing order, or return an empty list if no set of coins produces those counts.

## Idea

Go through the amounts in increasing order while keeping `ways`, the counts produced by the coins found so far (the classic unbounded-knapsack count, `ways[0] = 1`). At amount `i` only coins `<= i` can matter, and a coin of value exactly `i` adds exactly one way (using that single coin). So:

- `ways[i] == target`: no coin `i`;
- `ways[i] + 1 == target`: coin `i` must exist; add it and update `ways[a] += ways[a - i]` for `a >= i`;
- anything else: impossible, return `[]`.

Each decision is forced, so the answer is unique when it exists.

## Steps

1. `ways = [1, 0, ..., 0]`, `coins = []`.
2. For `i = 1..n`, compare `ways[i]` with `numWays[i-1]` as above.
3. Return `coins`.

## Complexity

- **Time:** O(n^2).
- **Space:** O(n).
