# 3232. Find if Digit Game Can Be Won

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/find-if-digit-game-can-be-won/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

All numbers are between 1 and 99. Alice takes either every one-digit number or every two-digit number, Bob gets the rest; Alice wins if her sum is strictly larger. Can she win?

## Idea

Alice simply picks the group with the larger sum. She wins unless the two groups have exactly the same sum.

## Steps

1. Sum the one-digit numbers and the two-digit numbers separately.
2. Return whether the two sums differ.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
