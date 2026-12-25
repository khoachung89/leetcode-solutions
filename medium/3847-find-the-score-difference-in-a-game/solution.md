# 3847. Find the Score Difference in a Game

**Difficulty:** Medium · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/find-the-score-difference-in-a-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Two players share a sequence of games. Before each game the roles may swap: once if the game's points are odd, and once more on every sixth game (indexes 5, 11, ...). The active player then scores that game's points. Return the first player's total minus the second's.

## Idea
Just follow the rules in order with one flag saying whether the first player is active; two swaps in the same game cancel out. Add the points to the difference with a plus or minus sign.

## Steps
1. `firstActive = true`, `diff = 0`.
2. For each game `i`: flip if `nums[i]` is odd; flip if `i % 6 == 5`.
3. Add `nums[i]` if the first player is active, subtract otherwise.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
