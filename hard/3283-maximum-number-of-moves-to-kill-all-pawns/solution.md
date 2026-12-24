# 3283. Maximum Number of Moves to Kill All Pawns

**Difficulty:** Hard · **Tags:** Array, Math, Bit Manipulation, Breadth-First Search, Game Theory, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-moves-to-kill-all-pawns/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A knight and up to 15 pawns sit on a 50 x 50 board. Two players take turns, Alice first: on a turn the player picks any remaining pawn and the knight travels to it by a shortest knight path (passing other pawns without capturing them), capturing it. Alice wants the total number of knight moves to be as large as possible and Bob as small as possible. Return the total under optimal play.

## Idea

Two separate parts:

- **Distances.** A turn always costs the knight distance between two squares, so run one BFS from the knight's start and from every pawn: a table of `(n + 1) x n` distances.
- **The game.** The state is the set of pawns still alive (a bitmask) and the square the knight stands on (the last captured pawn, or the start). Whose turn it is follows from how many pawns are gone: Alice when that count is even. Minimax: `dp[mask][i]` = moves still to come; Alice takes `max` over `j` in `mask` of `dist[i][j] + dp[mask without j][j]`, Bob takes `min`. `dp[0][*] = 0`, and removing a bit makes the mask smaller, so filling masks in increasing order works.

States where the knight stands on a pawn still in `mask` never occur and are skipped.

## Steps

1. BFS from each of the `n + 1` points to get `dist`.
2. For `mask = 1 .. 2^n - 1` and each point `i` not in `mask`: decide the player from `popcount(mask)`, and take max or min over `j` in `mask`.
3. Return `dp[full][start]`.

## Complexity

- **Time:** O(n · 2500 · 8) for the BFS runs plus O(2^n · n^2) for the DP.
- **Space:** O(2^n · n).
