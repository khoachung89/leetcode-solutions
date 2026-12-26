# 3222. Find the Winning Player in Coin Game

**Difficulty:** Easy · **Tags:** Math, Simulation, Game Theory · [Problem on LeetCode](https://leetcode.com/problems/find-the-winning-player-in-coin-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are `x` coins worth 75 and `y` coins worth 10. Alice and Bob alternately must take coins worth exactly 115 in total, Alice first; whoever cannot move loses. Return the winner's name.

## Idea

The only way to reach 115 with 75s and 10s is one 75 plus four 10s (two 75s already exceed 115, and 115 is not a multiple of 10). So nobody has a real choice: the game lasts exactly `min(x, y / 4)` moves. If that count is odd, Alice made the last move and Bob is stuck; otherwise Alice is stuck.

## Steps

1. Compute `turns = min(x, floor(y / 4))`.
2. Return `"Alice"` if `turns` is odd, else `"Bob"`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
