# 4100. Minimum Cost Path With Even XOR Parity

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-path-with-even-xor-parity/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
In a weighted tree whose nodes carry values, find the cheapest path between two different nodes whose XOR of node values has an even number of 1 bits, or -1.

## Idea
The number of 1 bits of `x ^ y` has the same parity as the sum of the bit counts of `x` and `y`. So only each node's parity bit (popcount mod 2) matters, and a path is valid when the XOR of its nodes' parity bits is 0. This is a classic tree DP: for each node `u` keep `down[u][p]`, the cheapest downward path starting at `u` (just `u` counts, at cost 0) whose parity is `p`. When a child `v` with edge cost `c` is merged into `u`, a path through `u` joins something already in `down[u][p]` with `down[v][p] + c`: equal parities XOR to 0. Then `down[u][bit[u] ^ q]` is improved with `down[v][q] + c`.

## Steps
1. Compute each node's parity bit.
2. Get a DFS order from node 0 iteratively (no recursion depth issues), with parents and edge costs.
3. Initialise `down[u][bit[u]] = 0` and the other parity to infinity.
4. Process nodes in reverse DFS order; for each child `v` of `u`: update the answer with `down[u][p] + c + down[v][p]` for both `p`, then fold the child into `down[u]`.
5. Return the best value, or -1. Costs are summed in 64-bit.

## Complexity
- **Time:** O(n).
- **Space:** O(n).
