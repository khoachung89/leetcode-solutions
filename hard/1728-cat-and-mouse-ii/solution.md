# 1728. Cat and Mouse II

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Graph Theory, Topological Sort, Memoization, Minimax, Matrix, Game Theory, Zero-Sum Game · [Problem on LeetCode](https://leetcode.com/problems/cat-and-mouse-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On a small grid with walls, a mouse and a cat take turns (mouse first). Each may stay or jump up to its own maximum distance in a straight line without crossing a wall. The cat wins by landing on the mouse or reaching the food first; the mouse wins by reaching the food; if the game drags on forever the cat wins. Decide whether the mouse wins with perfect play from both sides.

## Idea

A game state is `(mouse cell, cat cell, whose turn)`, at most 64 * 64 * 2 = 8192 states. A plain recursive minimax struggles because the state graph has cycles (both players can stay or move back). Instead, solve the game backwards from the states whose result is known, like a topological sort:

- Terminal states: same cell or cat on food means cat wins; mouse on food means mouse wins.
- When a state is decided, look at every state that could have led to it (the other player moved). If that player is the winner here, the earlier state is a win for them: they simply make this move.
- Otherwise decrease that earlier state's count of undecided moves. When the count hits zero, every move loses for the player to move, so the earlier state is a win for the opponent.

States never decided this way are positions where nobody can force a win, so the game can loop; by the rules those belong to the cat. Moves are straight lines, so "cells that can reach `x`" equal "cells reachable from `x`", which lets us reuse the forward move lists as reverse edges.

## Steps

1. Locate `M`, `C`, `F`, and precompute each open cell's move list for the mouse and for the cat (the cell itself included, since staying is allowed).
2. `degree[m][c][0] = len(mouseMoves[m])`, `degree[m][c][1] = len(catMoves[c])`.
3. Mark all terminal states and push them on a queue.
4. Pop a state, and for each predecessor (cat moves into it if it is the mouse's turn, mouse moves into it if it is the cat's turn) apply the two rules above, pushing newly decided states.
5. The answer is whether `(mouseStart, catStart, mouse to move)` was marked a mouse win.

## Complexity

- **Time:** O(S * (R + C)) where S = (R * C)^2 * 2 states and each state has O(R + C) moves; tiny for an 8 x 8 grid.
- **Space:** O(S) for results and degrees.
