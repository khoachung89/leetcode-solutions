# 2440. Create Components With Same Value

**Difficulty:** Hard · **Tags:** Array, Math, Tree, Depth-First Search, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/create-components-with-same-value/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each node of a tree carries a positive value. Delete some edges so that every resulting component has the same total value, and return the largest number of edges that can be deleted.

## Idea

If the tree is split into `k` components with equal sums, each sum is `total / k`, so `k` must divide `total`. Since every value is at least 1, `k` is at most `n`. Try `k` from `n` down to 1 and return `k - 1` for the first one that works.

For a fixed target `t`, a greedy post-order check is exact. Process nodes bottom-up and keep the leftover sum of each subtree (what is still attached to it). If a leftover exceeds `t`, it can never be fixed, because values are positive and the leftover can only grow on the way up. If it equals `t`, cut the edge above that node and pass 0 upward. Otherwise pass the leftover to the parent. The split works exactly when the root ends with leftover 0.

The number of divisors of `total` (at most `50 * 2 * 10^4 = 10^6`) is small, so the whole search is cheap. A BFS order computed once, read backwards, replaces recursion and avoids deep stacks on path-shaped trees.

## Steps

1. Build the adjacency list and one traversal order from node 0 with each node's parent.
2. Let `total = sum(nums)`.
3. For `k` from `n` down to 1, if `total % k == 0`, run the check with `t = total / k`:
   walk the order backwards, cut when the leftover equals `t`, fail when it exceeds `t`, add the leftover to the parent otherwise.
4. Return `k - 1` for the first `k` whose check passes (`k = 1` always passes).

## Complexity

- **Time:** O(n · d), where `d` is the number of divisors of `total` that are at most `n`.
- **Space:** O(n).
