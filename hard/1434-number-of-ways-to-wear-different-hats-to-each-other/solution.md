# 1434. Number of Ways to Wear Different Hats to Each Other

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation, Bitmask, Bipartite Graph, Matching (Graph), Perfect Matching · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-to-wear-different-hats-to-each-other/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Up to 10 people, each with a list of acceptable hats out of 40 kinds. Count, modulo 1e9+7, the ways to give every person one acceptable hat so that no two people share a hat kind.

## Idea

A bitmask DP needs the small side in the mask. Iterating over people and masking hats would need 2^40 states; iterating over **hats** and masking **people** needs only 2^10.

Process hats 1..40 one at a time. `dp[mask]` is the number of ways to assign distinct hats, among the hats processed so far, to exactly the set `mask` of people. When hat `h` arrives, it is either left unused (state unchanged) or given to one person `p` who likes it and has no hat yet (`mask -> mask | bit(p)`). Updating masks from high to low lets the same array hold both layers, exactly like a 0/1 knapsack, because a transition only moves to a larger mask.

## Steps

1. Invert the input: for each hat, the list of people who like it.
2. `dp = [0] * 2^n`, `dp[0] = 1`.
3. For each hat with at least one fan, for `mask` from `2^n - 1` down to 0 with `dp[mask] > 0`, and each fan `p` not in `mask`: add `dp[mask]` to `dp[mask | bit(p)]`.
4. Return `dp[2^n - 1]`.

## Complexity

- **Time:** O(40 · 2^n · n), about 4 · 10^5 for n = 10.
- **Space:** O(2^n + total list sizes).
