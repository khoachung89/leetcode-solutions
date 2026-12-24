# 1510. Stone Game IV

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming, Minimax, Game Theory, Nim Game, Sprague–Grundy Theorem, Zero-Sum Game · [Problem on LeetCode](https://leetcode.com/problems/stone-game-iv/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two players alternately remove a positive perfect-square number of stones from a single pile of `n`; whoever cannot move loses. Alice moves first and both play optimally. Return whether Alice wins.

## Idea

The game state is just the number of stones left, and the rules are the same for both players, so each pile size is either a winning or a losing position for the player about to move. A position is winning exactly when some move leads to a losing position for the opponent; a pile of 0 is losing (no move is possible). Filling a table from 0 up to `n` therefore decides every size, and each size tries at most `sqrt(k)` moves.

## Steps

1. `win[0] = false`.
2. For `k = 1..n`, set `win[k] = true` if some `j` with `j * j <= k` has `win[k - j * j] == false` (stop at the first one).
3. Return `win[n]`.

## Complexity

- **Time:** O(n sqrt(n)).
- **Space:** O(n).
