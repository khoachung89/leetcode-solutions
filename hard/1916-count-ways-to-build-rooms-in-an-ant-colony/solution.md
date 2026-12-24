# 1916. Count Ways to Build Rooms in an Ant Colony

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Tree, Depth-First Search, Graph Theory, Topological Sort, Combinatorics, DP on Trees, Fermat's Little Theorem · [Problem on LeetCode](https://leetcode.com/problems/count-ways-to-build-rooms-in-an-ant-colony/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Rooms form a tree rooted at room 0: each room can only be built after its parent room. Count the orders in which all rooms can be built, modulo `10^9 + 7`.

## Idea
We are counting the topological orders of a rooted tree. Take a random permutation of the `n` rooms: it is valid exactly when every room comes before all other rooms of its subtree. For a room whose subtree has `s` nodes, that happens with probability `1/s`, and these events are independent across rooms (each one only fixes which element of its own subtree is first). Therefore

`answer = n! / (size(0) · size(1) · ... · size(n-1))`.

The same formula falls out of the tree DP that merges children with multinomial coefficients. Division modulo a prime is multiplication by a modular inverse.

## Steps
1. Build child lists from `prevRoom`.
2. Get a BFS order from room 0 (parents before children) and compute subtree sizes by walking that order backwards, adding each room's size into its parent. No recursion, so deep chains are safe.
3. Precompute inverses `inv[1..n]` in linear time with `inv[i] = -(M / i) · inv[M mod i] mod M` (equivalently `i^(M-2)` by Fermat's little theorem).
4. Multiply `n!` by `inv[size]` for every room and return the result.

JavaScript and TypeScript multiply residues with a split multiplication so that intermediate values stay below 2^53.

## Complexity
- **Time:** O(n).
- **Space:** O(n).
