# 1449. Form Largest Integer With Digits That Add up to Target

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Knapsack Problem, Complete Knapsack · [Problem on LeetCode](https://leetcode.com/problems/form-largest-integer-with-digits-that-add-up-to-target/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Digit `d` (1 to 9) costs `cost[d-1]`, and each digit may be used any number of times. Build the largest possible integer whose digit costs add up to exactly `target`, and return it as a string, or `"0"` if no such integer exists.

## Idea

There are no zeros, so a number with more digits is always larger. The problem therefore splits in two:

1. **How many digits at most?** This is an unbounded (complete) knapsack: `best[t]` = the largest number of digits whose costs sum to exactly `t`, with `best[0] = 0` and `best[t] = max(best[t - cost] + 1)` over the digits, or -1 when `t` cannot be reached.
2. **Which digits, in which order?** With the length fixed at `best[target]`, a larger first digit always wins. Rebuild greedily from the front: try digits from 9 down to 1 and take the first one with `best[t - cost] == best[t] - 1`, meaning the remaining budget can still be filled with exactly the remaining number of digits. Then repeat on the rest of the budget.

## Steps

1. Fill `best[0..target]` as above (-1 means unreachable).
2. If `best[target] < 0`, return `"0"`.
3. Let `t = target`. While `t > 0`, pick the largest digit `d` with `cost[d-1] <= t` and `best[t - cost[d-1]] == best[t] - 1`; append it and subtract its cost.
4. Return the digits.

## Complexity

- **Time:** O(9 · target) for the table, plus O(9 · length) for the rebuild.
- **Space:** O(target).
