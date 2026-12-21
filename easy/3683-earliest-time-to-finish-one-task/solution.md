# 3683. Earliest Time to Finish One Task

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/earliest-time-to-finish-one-task/)

## What is asked

Each task is a pair (start time, duration). Return the earliest moment at which at least one task is finished.

## Idea

A task started at `s` with duration `t` is done at `s + t`. The first task to finish is simply the one with the smallest `s + t`.

## Steps

1. For each task compute `s + t`.
2. Return the minimum.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
