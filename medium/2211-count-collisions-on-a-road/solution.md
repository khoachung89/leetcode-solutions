# 2211. Count Collisions on a Road

**Difficulty:** Medium · **Tags:** String, Stack, Simulation · [Problem on LeetCode](https://leetcode.com/problems/count-collisions-on-a-road/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cars on a line move left (`'L'`), right (`'R'`) or stand still (`'S'`), all at the same speed. A head-on crash of two moving cars scores 2, a moving car hitting a stopped one scores 1, and crashed cars stop where they are. Return the total score.

## Idea

Rather than simulate, ask which cars end up crashing. A crash scores exactly one point for every moving car involved (2 for two movers, 1 for one mover and one stopped car), and a car stops for good after its first crash. So the total equals **the number of moving cars that ever crash**.

Which moving cars never crash? Only the `'L'` cars at the very start (nothing is to their left) and the `'R'` cars at the very end (nothing to their right). Every other moving car is heading toward something that is or will become stopped: an `'L'` car not in the leading block has an `'S'` or `'R'` somewhere to its left, which either is stationary or will crash and stop before it gets there; symmetrically for `'R'` cars.

So: strip the leading `L`s and trailing `R`s, then count the characters that are not `'S'`.

## Steps

1. Move `lo` past the leading `'L'`s and `hi` back past the trailing `'R'`s.
2. Count the characters in `directions[lo..hi]` that are not `'S'`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
