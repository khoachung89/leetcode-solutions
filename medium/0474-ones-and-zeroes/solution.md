# 474. Ones and Zeroes

**Difficulty:** Medium · **Tags:** Array, String, Dynamic Programming, Knapsack Problem, 0-1 Knapsack · [Problem on LeetCode](https://leetcode.com/problems/ones-and-zeroes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

From a list of binary strings, choose as many strings as possible such that, together, they contain at most `m` zeros and at most `n` ones.

## Idea

Each string is an item that is either taken or not, and it "weighs" its number of zeros and its number of ones; every item is worth 1. This is the 0/1 knapsack problem with **two** capacities instead of one. The DP table `best[z][o]` stores the largest number of strings that fit into budgets `z` zeros and `o` ones using the strings processed so far. Adding a string with `zc` zeros and `oc` ones gives `best[z][o] = max(best[z][o], best[z - zc][o - oc] + 1)`.

As in the one-dimensional knapsack, we can keep a single table if we fill it from high budgets to low ones: then `best[z - zc][o - oc]` still holds the value from before this string, so no string is counted twice.

## Steps

1. Create `best` of size `(m + 1) × (n + 1)` filled with 0.
2. For each string, count its zeros `zc` and ones `oc`.
3. For `z` from `m` down to `zc` and `o` from `n` down to `oc`, update `best[z][o]` with `best[z - zc][o - oc] + 1`.
4. Return `best[m][n]`.

## Complexity

- **Time:** O(L + k·m·n), where k is the number of strings and L their total length.
- **Space:** O(m·n).
