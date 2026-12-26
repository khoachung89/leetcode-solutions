# 909. Snakes and Ladders

**Difficulty:** Medium · **Tags:** Array, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/snakes-and-ladders/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An `n x n` board is numbered 1 to `n^2` starting at the bottom-left corner, with the direction of each row alternating. Some squares hold a snake or ladder that sends you to another square. Each move is a die roll of 1 to 6; if you land on a snake or ladder you must take it (but only that one, never a second one at its end). Return the fewest moves from square 1 to square `n^2`, or -1 if it cannot be reached.

## Idea

Every move costs the same, so "fewest moves" is a shortest path in an unweighted graph: BFS. The nodes are the squares 1..n^2; from square `s` there is an edge to each of `s+1 .. s+6`, redirected to the snake or ladder destination when that square has one. The only fiddly part is translating a square number into a row and column: the row is counted from the bottom, and every second row runs right to left.

## Steps

1. Write a helper that maps square `s` to `board[row][col]`: `r = (s-1) / n`, `c = (s-1) % n`, `row = n-1-r`, `col = c` for even `r` and `n-1-c` for odd `r`.
2. BFS from square 1 with `moves[1] = 0`.
3. For square `s`, try `next = s+1 .. min(s+6, n^2)`; if `board` at `next` is not -1, jump to that value (without following any further jump).
4. The first time a square is reached gives its distance; return it when `n^2` is dequeued, or -1 if the queue empties.

## Complexity

- **Time:** O(n^2): each square is enqueued once and has 6 outgoing moves.
- **Space:** O(n^2) for the distances and the queue.
