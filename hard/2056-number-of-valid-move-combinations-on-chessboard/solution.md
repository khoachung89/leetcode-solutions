# 2056. Number of Valid Move Combinations On Chessboard

**Difficulty:** Hard · **Tags:** Array, String, Backtracking, Simulation · [Problem on LeetCode](https://leetcode.com/problems/number-of-valid-move-combinations-on-chessboard/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Up to four rooks, bishops and at most one queen sit on an 8 x 8 board. Every piece picks a destination along one of its directions (or stays), and all pieces then slide at one square per second at the same time, each stopping at its own destination. Count the choices of destinations for which no two pieces are ever on the same square at the same second.

## Idea

The search space is small: a queen has at most 28 choices (27 squares plus staying), a rook 15, a bishop at most 14, so even four pieces give fewer than 100,000 combinations. What makes the problem tricky is only the collision rule, and it becomes simple once every move is written as a timeline: the square the piece occupies at seconds 1, 2, ..., 7 (no slide lasts longer than 7 seconds, and after arriving the piece keeps its square). Two moves conflict exactly when their timelines agree at some second. With timelines precomputed, plain backtracking picks one move per piece and checks it against the moves already chosen, pruning a branch as soon as a pair clashes.

## Steps

1. For each piece, list its moves: "stay" (its own square seven times) and, for each allowed direction and each distance `d` that stays on the board, the timeline whose square at second `t` is `start + dir * min(t, d)`.
2. Backtrack over the pieces in order. For piece `i`, try each of its moves; keep it only if its timeline differs at every second from every already chosen timeline.
3. When all pieces have a move, count one valid combination.

## Complexity

- **Time:** O(M^k · k · 7) in the worst case, where M ≤ 28 is the number of moves per piece and k ≤ 4 pieces; pruning cuts this a lot in practice.
- **Space:** O(k · M · 7) for the timelines plus O(k) recursion depth.
