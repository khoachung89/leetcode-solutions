# 3149. Find the Minimum Cost Array Permutation

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/find-the-minimum-cost-array-permutation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a permutation `nums` of `0..n-1` (`n <= 14`), build another permutation `perm` that minimises the cyclic score `sum |perm[i] - nums[perm[(i + 1) mod n]]|`. Among all optimal answers return the lexicographically smallest.

## Idea

The score is a sum over consecutive pairs of a **cycle**, so rotating `perm` does not change it. Every optimal cycle can therefore be rotated to start with `0`, and the lexicographically smallest answer must start with `0`. That fixes the start and turns the task into a travelling-salesman-style bitmask DP.

Let `cost[mask][last]` be the cheapest way to **finish** the cycle when the values in `mask` are already placed (always including 0) and `last` was placed most recently. Placing `next` costs `|last - nums[next]|`; when every value is placed, closing the cycle back to 0 costs `|last - nums[0]|`. Computing the DP "from the state to the end" (rather than from the start) is what makes the lexicographic reconstruction easy: from the start state, repeatedly take the **smallest** `next` whose step cost plus `cost[mask | next][next]` still equals the optimum of the current state.

## Steps

1. `cost[full][last] = |last - nums[0]|`.
2. For masks from `full - 1` down to 1 (only masks containing 0), for each `last` in the mask: `cost[mask][last] = min over next not in mask of |last - nums[next]| + cost[mask | next][next]`.
3. Start with `perm = [0]`, `mask = {0}`, `last = 0`. Repeatedly append the smallest `next` that keeps the optimum.
4. Return `perm`.

## Complexity

- **Time:** O(2^n · n²), about 3 million steps for `n = 14`.
- **Space:** O(2^n · n).
