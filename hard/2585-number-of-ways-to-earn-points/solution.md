# 2585. Number of Ways to Earn Points

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Knapsack Problem, Multiple Knapsack · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-to-earn-points/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An exam has several question types; type `i` has `count_i` interchangeable questions worth `marks_i` points each. Count, modulo 10^9 + 7, how many ways there are to score exactly `target`, where a way is how many questions of each type we solve (questions of the same type are indistinguishable).

## Idea

Because questions of one type are identical, a way is just a vector `(c_1, ..., c_m)` with `0 <= c_i <= count_i` and `sum c_i * marks_i = target`. This is a counting version of the bounded (multiple) knapsack.

Process the types one at a time and keep `dp[s]`, the number of ways to reach exactly `s` points with the types seen so far. Adding a type with `count` questions of `marks` points:

`new[s] = dp[s] + dp[s - marks] + dp[s - 2 * marks] + ... (up to count terms, while the index stays >= 0)`.

Updating a single array from high `s` to low `s` keeps the right-hand side on the old values, exactly like the 0/1 knapsack trick. With `target <= 1000`, at most 50 types and `count <= 50`, the triple loop does at most about 2.5 million additions. (A sliding window sum over each residue class modulo `marks` would remove the `count` factor, but it is not needed here.)

## Steps

1. `dp = [1, 0, ..., 0]` of length `target + 1`.
2. For each type `(count, marks)`, for `s` from `target` down to 1: add `dp[s - c * marks]` for `c = 1..count` while `c * marks <= s`, and store the sum modulo 10^9 + 7.
3. Return `dp[target]`.

## Complexity

- **Time:** O(target * sum of counts), at most about 2.5 * 10^6 steps.
- **Space:** O(target).
