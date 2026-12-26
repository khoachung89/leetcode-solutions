# 1688. Count of Matches in Tournament

**Difficulty:** Easy · **Tags:** Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/count-of-matches-in-tournament/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A knockout tournament pairs teams each round (an odd team out advances for free) until one winner remains. Count all matches played.

## Idea

Every match eliminates exactly one team, and a single winner remains at the end, so `n - 1` teams are eliminated and `n - 1` matches are played, whatever the byes.

## Steps

1. Return `n - 1`.

Simulating the rounds (`n / 2` matches, `(n + 1) / 2` teams advance) gives the same result in O(log n).

## Complexity

- **Time:** O(1).
- **Space:** O(1).
