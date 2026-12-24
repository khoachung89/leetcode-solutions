# 773. Sliding Puzzle

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Backtracking, Breadth-First Search, Memoization, Matrix, Heuristic Search, Bidirectional Search, A* Search · [Problem on LeetCode](https://leetcode.com/problems/sliding-puzzle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A 2 x 3 board holds the tiles 1 to 5 and one empty cell (0). A move slides a tile next to the empty cell into it. Return the fewest moves that reach the solved layout `[[1,2,3],[4,5,0]]`, or -1 if it can never be reached.

## Idea

The whole board is one state, and there are at most 6! = 720 states. Each move is an edge of weight 1 between two states, so the fewest moves is a shortest path in an unweighted graph: breadth-first search from the starting board. Encoding a board as a 6-character string makes states easy to hash. For the blank at flattened index `i`, the cells it can swap with are fixed: `[[1,3],[0,2,4],[1,5],[0,4],[1,3,5],[2,4]]`.

## Steps

1. Flatten the board into a string `start`; the goal is `"123450"`.
2. BFS from `start`, storing the distance of each state the first time it is seen.
3. For each dequeued state, if it is the goal return its distance; otherwise find the `0`, swap it with each neighbour index and enqueue new states.
4. If the queue empties, the goal is unreachable: return -1. (Exactly half of the 720 layouts are reachable, by a parity argument.)

## Complexity

- **Time:** O(S * 6) with S = 720 states, i.e. constant for this fixed board size.
- **Space:** O(S) for the distance map and queue.
