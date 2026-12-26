# 1599. Maximum Profit of Operating a Centennial Wheel

**Difficulty:** Medium · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/maximum-profit-of-operating-a-centennial-wheel/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A Ferris wheel takes up to four people per rotation; each rotation costs a fixed amount and each boarding person pays a fixed fee. New people arrive before each rotation according to a list. Find the smallest number of rotations after which stopping gives the highest profit, or -1 if no point gives a positive profit.

## Idea

Stopping after `k` rotations earns exactly the profit accumulated during those `k` rotations, so the task is to find the earliest maximum of a running total. Simulate rotation by rotation: add new arrivals to the queue (while the list lasts), board `min(4, waiting)`, update the profit, and remember the rotation count whenever the profit beats the best seen so far. Using a strict `>` keeps the earliest count on ties, and starting the best at 0 makes a never-positive run return -1.

## Steps

1. `waiting = profit = 0`, `bestProfit = 0`, `bestTurns = -1`, `i = 0`.
2. While there are arrivals left (`i < len`) or people waiting:
   - add `customers[i]` to `waiting` if `i < len`;
   - board `min(4, waiting)` and add `board * boardingCost - runningCost` to `profit`;
   - `i += 1`; if `profit > bestProfit`, record `bestProfit = profit`, `bestTurns = i`.
3. Return `bestTurns`.

## Complexity

- **Time:** O(n + total customers / 4) rotations.
- **Space:** O(1).
