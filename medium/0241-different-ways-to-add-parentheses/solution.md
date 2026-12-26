# 241. Different Ways to Add Parentheses

**Difficulty:** Medium · **Tags:** Math, String, Dynamic Programming, Recursion, Memoization, Bracket Sequences · [Problem on LeetCode](https://leetcode.com/problems/different-ways-to-add-parentheses/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An arithmetic expression contains non-negative integers and the operators `+`, `-` and `*`. Return the result of every possible way to fully bracket it (one value per bracketing, duplicates kept, any order).

## Idea

Every full bracketing has one operator that is evaluated **last**: the root of its expression tree. If that operator is the `k`-th one, the left part and the right part are bracketed independently, and the result is `left op right` for every pair of a left value and a right value. So:

`values(lo..hi) = { a op_k b : lo <= k < hi, a in values(lo..k), b in values(k+1..hi) }`

with a single number as the base case. This is the same split-at-the-root recursion that counts binary trees (Catalan numbers, problem 96). The same sub-range is asked for many times from different splits, so the lists are memoised by `(lo, hi)` on the token array. Tokenising first (numbers and operators in two lists) handles multi-digit numbers cleanly.

## Steps

1. Split the string into `nums` and `ops`, so the expression is `nums[0] ops[0] nums[1] ... nums[m]`.
2. Define `solve(lo, hi)`: if `lo == hi`, return `[nums[lo]]`.
3. Otherwise, for each `k` in `lo..hi-1`, combine every `a` from `solve(lo, k)` with every `b` from `solve(k+1, hi)` using `ops[k]`.
4. Cache and return the list; the answer is `solve(0, m)`.

## Complexity

- **Time:** proportional to the size of the output, which grows like the Catalan number C(m) for `m` operators (the expressions are short, so this stays small); memoisation means each range is built once.
- **Space:** O(m^2) cached lists, whose total size is dominated by the final answer.
