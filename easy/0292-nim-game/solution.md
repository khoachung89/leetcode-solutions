# 292. Nim Game

**Difficulty:** Easy · **Tags:** Math, Brainteaser, Minimax, Game Theory, Nim Game, Impartial Game · [Problem on LeetCode](https://leetcode.com/problems/nim-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two players alternately remove 1, 2 or 3 stones from one heap; whoever takes the last stone wins. You move first and both sides play perfectly. Decide whether you win for a heap of `n` stones.

## Idea

Label each heap size as winning (W) or losing (L) for the player about to move. A position is W if some move reaches an L position, and L if every move reaches a W position.

- 1, 2, 3 are W: take everything.
- 4 is L: every move leaves 1, 2 or 3, which are W for the opponent.
- 5, 6, 7 are W: move to 4.
- 8 is L again, and the pattern repeats with period 4.

The strategy behind it: from a multiple of 4, whatever you take (`k`), the opponent takes `4 - k` and returns a multiple of 4 to you, until you face 0 stones. From any other size, you take `n % 4` and put the opponent in that spot. So you win exactly when `n % 4 != 0`.

A DP over all sizes would also work but `n` can be about 2^31, so the closed form is required.

## Steps

1. Return `n % 4 != 0`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
