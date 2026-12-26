# 3996. Even Number of Knight Moves

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/even-number-of-knight-moves/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
On an 8 x 8 chessboard, decide whether a knight can go from one square to another using an even number of moves.

## Idea
Colour the board like a chessboard: the colour is the parity of `x + y`. A knight move changes one coordinate by 1 and the other by 2, so `x + y` changes by an odd amount and the colour always flips. After an even number of moves the knight is on its starting colour, after an odd number on the other colour.

On an 8 x 8 board the knight can reach every square, so some route always exists, and every route between two squares has the parity fixed by their colours. Hence an even route exists exactly when both squares share a colour (including the zero-move case of the same square).

## Steps
1. Return whether `(start[0] + start[1]) % 2 == (target[0] + target[1]) % 2`.

## Complexity
- **Time:** O(1).
- **Space:** O(1).
