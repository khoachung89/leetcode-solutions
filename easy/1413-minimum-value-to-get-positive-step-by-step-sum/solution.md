# 1413. Minimum Value to Get Positive Step by Step Sum

**Difficulty:** Easy · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-value-to-get-positive-step-by-step-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the smallest positive starting value such that, adding the array's elements to it one at a time, the running total never drops below 1.

## Idea

With start value `s`, the running totals are `s + P1, s + P2, ...` where `Pi` are the prefix sums of the array. All of them are at least 1 exactly when `s + min(P) >= 1`. Including the empty prefix 0 in the minimum also enforces that `s` itself is at least 1, so the answer is `1 - min(0, P1, P2, ...)`.

## Steps

1. Keep a running sum and the lowest value it has reached, starting both at 0.
2. Add each element and update the lowest value.
3. Return `1 - lowest`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
