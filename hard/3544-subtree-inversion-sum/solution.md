# 3544. Subtree Inversion Sum

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/subtree-inversion-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A tree is rooted at node 0 and every node has a value. Inverting a node multiplies every value in its subtree by -1. You may invert any set of nodes, as long as whenever one chosen node is an ancestor of another, they are at least `k` edges apart. Return the largest possible sum of all values.

## Idea

A node's final sign is `(-1)^(number of inverted nodes on its root path, itself included)`. Whether a node may be inverted depends only on how far up the nearest inverted ancestor is. So when we stand at node `u`, everything that matters from above fits in two small numbers:

- `s`: the sign already applied from above (even or odd number of inversions);
- `d`: the distance to the nearest inverted ancestor, capped at `k` ("far enough", which also covers "none").

`dp[u][s][d]` is the best sum of `u`'s subtree in that situation. Two choices:

- do not invert `u`: its value counts with sign `s`, and each child sees `(s, min(d + 1, k))`;
- invert `u` (only if `d == k`): its value counts with the opposite sign, and each child sees `(1 - s, 1)`.

Children are independent once `(s, d)` is fixed, so we add their DP values. The answer is `dp[0][+][k]`.

The tree can be a 5 * 10^4 long chain, so the DP runs over a BFS order in reverse instead of recursion.

## Steps

1. Build the adjacency list, a BFS order from 0, and each node's parent.
2. Visit nodes in reverse BFS order. For node `u`, with `cs[s][d]` the sum of its children's `dp[c][s][d]` (all zero for a leaf), set for `d` in `1..k`:
   `dp[u][s][d] = val_s + cs[s][min(d + 1, k)]`, and when `d == k` also try `-val_s + cs[1 - s][1]`, where `val_s` is `nums[u]` with sign `s`.
3. Add `dp[u]` into the parent's child sums.
4. Return `dp[0][0][k]`.

## Complexity

- **Time:** O(n * k).
- **Space:** O(n * k) in the worst case for pending child sums (much less in practice, since a node's buffer is freed once it is used).
