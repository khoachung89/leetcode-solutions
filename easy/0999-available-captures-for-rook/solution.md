# 999. Available Captures for Rook

**Difficulty:** Easy · **Tags:** Array, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/available-captures-for-rook/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An 8 × 8 board holds one white rook `R`, some white bishops `B`, some black pawns `p` and empty squares `.`. Count the pawns the rook attacks right now, that is, pawns it reaches moving in a straight line along its row or column without passing another piece.

## Idea

The rook's reach in each of the four directions ends at the first non-empty square (or the edge). So at most four squares matter: the first piece met in each direction. It is a capture exactly when that piece is a pawn.

## Steps

1. Find the rook's square.
2. For each of the four directions, step away from the rook until leaving the board or meeting a piece.
3. If the piece met is `p`, count one capture.
4. Return the count (0 to 4).

## Complexity

- **Time:** O(n²) to find the rook, O(n) for the scans; constant for a fixed 8 × 8 board.
- **Space:** O(1).
