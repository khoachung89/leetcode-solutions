# 4003. Minimum Cost Path with Alternating Directions III

**Difficulty:** Hard · **Tags:** Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Travel from the top-left to the bottom-right cell of an `m x n` grid. Entering cell `(i, j)` costs `(i + 1)(j + 1)` (the start cell is paid too). Actions are numbered 1, 2, 3, ...: odd actions "should" go right or down, even actions "should" go left or up. Moving against that rule adds the penalty of the cell you leave, and you may also wait in a cell for its penalty. Every action flips the parity. Find the cheapest total.

## Idea

The only thing about the past that matters for the future is where we stand and whether the next action is odd or even. So the true state is `(cell, parity)`: `2 · m · n` states. Every action is an edge to a neighbour state with a non-negative cost:

- wait: same cell, parity flips, cost `penalty[i][j]`;
- move to a neighbour: parity flips, cost = entrance cost of the neighbour, plus `penalty[i][j]` when the direction breaks the rule for the current parity.

Moves may go back and forth (the waiting trick in the samples shows why detours can pay off), so there is no DP order; with non-negative edge weights, Dijkstra's algorithm finds the cheapest route.

## Steps

1. Encode a state as `2 · (i · n + j) + p`, where `p = 1` means the next action is odd.
2. Start from `(0, 0)` with `p = 1` and distance 1 (the start cell's entrance cost).
3. Run Dijkstra: pop the closest state, relax the wait edge and the up to four move edges as above.
4. The first time a state at `(m - 1, n - 1)` is popped, its distance is the answer (either parity).

## Complexity

- **Time:** O(V log V) with V = 2 · m · n ≤ 2 · 10^5 states and at most 5 edges each.
- **Space:** O(V) for distances and the heap.
