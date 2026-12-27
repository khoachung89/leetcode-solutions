# 2656. Maximum Sum With Exactly K Elements

**Difficulty:** Easy · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-sum-with-exactly-k-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeat k times: take an element, add it to the score, and put back that element plus one. Maximise the score.

## Idea

Picking the largest value is always best, and putting back `max + 1` keeps it the largest. So the picks are `m, m + 1, ..., m + k - 1`, an arithmetic series with sum `m*k + k*(k-1)/2`.

## Steps

1. Find `m = max(nums)`.
2. Return `m * k + k * (k - 1) / 2`.

## Complexity

- **Time:** O(n) to find the maximum.
- **Space:** O(1).
