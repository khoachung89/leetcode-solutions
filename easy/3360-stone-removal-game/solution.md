# 3360. Stone Removal Game

**Difficulty:** Easy · **Tags:** Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/stone-removal-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two players take stones from a pile; the first move takes 10, and every later move takes one fewer than the move before it. A player who cannot take the required number loses. Given the pile size, does the first player win?

## Idea

There is no choice in this game, so just play it: subtract 10, 9, 8, ... while the pile allows, flipping the turn each time. Whoever is to move when the pile is too small loses.

## Steps

1. `take = 10`, Alice to move.
2. While `take > 0` and `n >= take`: `n -= take`, `take -= 1`, switch the player.
3. The player to move has lost; return true if that is Bob.

## Complexity

- **Time:** O(1) (at most 10 moves).
- **Space:** O(1).
