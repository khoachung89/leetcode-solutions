# 688. Knight Probability in Chessboard

**Difficulty:** Medium · **Tags:** Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/knight-probability-in-chessboard/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A knight starts on a given square of an `n x n` board and makes `k` moves, each one chosen uniformly among its 8 knight moves. Once it leaves the board it stops. Return the probability that it is still on the board after all `k` moves.

## Idea

Track a probability distribution over the squares instead of single paths. After each move, every square passes one eighth of its probability to each of its 8 targets; mass sent off the board is simply dropped. After `k` rounds, the probability still on the board is the sum of the grid. The number of paths grows like `8^k`, but the board only has `n²` squares, so this layer-by-layer DP stays small.

## Steps

1. `prob` is an `n x n` grid with 1 at the start square.
2. Repeat `k` times: make a zero grid `next`; for every square with probability `p`, add `p / 8` to each on-board knight target.
3. Replace `prob` by `next`.
4. Return the sum of `prob`.

## Complexity

- **Time:** O(k · n² · 8).
- **Space:** O(n²) for two layers.
