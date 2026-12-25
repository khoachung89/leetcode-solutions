# 3857. Minimum Cost to Split into Ones

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-split-into-ones/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Start with the number `n`. An operation replaces some `x` by two positive parts `a + b = x` and costs `a · b`. Keep splitting until only ones are left, and return the smallest possible total cost.

## Idea

A DP over `x` (try every first split) works for `n ≤ 500`, but it reveals something stronger: every strategy costs the same.

Picture `x` as `x` unit tokens. Splitting it into groups of `a` and `b` tokens separates exactly `a · b` pairs of tokens, one from each side. Two tokens that end up in different groups never meet again, and at the end every pair of the `n` tokens has been separated, each pair exactly once. So the total cost is always the number of pairs, `n · (n - 1) / 2`.

(The DP `f(x) = min over a of a·(x-a) + f(a) + f(x-a)` confirms this for every `x` up to 500.)

## Steps

1. Return `n · (n - 1) / 2`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
