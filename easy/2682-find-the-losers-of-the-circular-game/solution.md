# 2682. Find the Losers of the Circular Game

**Difficulty:** Easy · **Tags:** Array, Hash Table, Simulation · [Problem on LeetCode](https://leetcode.com/problems/find-the-losers-of-the-circular-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`n` friends sit in a circle and pass a ball, starting from friend 1; on the `i`-th pass the ball moves `i · k` seats clockwise. The game stops as soon as someone gets the ball for the second time. Return, in increasing order, the friends who never held it.

## Idea

Just simulate. Mark each seat when the ball lands there; the first time it lands on a marked seat, stop. The ball can visit at most `n` distinct seats before a repeat, so the loop runs at most `n` times. The unmarked seats are the answer, and scanning them in seat order gives them sorted.

## Steps

1. Keep a boolean array `got` of size `n`, `pos = 0`, `step = 1`.
2. While `got[pos]` is false: mark it, move `pos = (pos + step · k) mod n`, increase `step`.
3. Return every `i + 1` with `got[i]` false.

## Complexity

- **Time:** O(n).
- **Space:** O(n).
