# 3168. Minimum Number of Chairs in a Waiting Room

**Difficulty:** Easy · **Tags:** String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-chairs-in-a-waiting-room/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string of events says, second by second, whether a person enters (`E`) or leaves (`L`) a room that starts empty. Find the fewest chairs so that everyone inside always has a seat.

## Idea

The chairs needed equal the largest number of people inside at any moment. Track the running count (+1 on `E`, -1 on `L`) and its maximum.

## Steps

1. `inside = best = 0`.
2. For each event, update `inside` and set `best = max(best, inside)`.
3. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
