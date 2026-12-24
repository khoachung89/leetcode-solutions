# 3575. Maximum Good Subtree Score

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/maximum-good-subtree-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each node of a rooted tree has a value. For every node, pick a subset of nodes in its subtree such that, writing all picked values in decimal, no digit appears twice overall; the node's score is the largest possible sum. Return the sum of all node scores modulo 1e9+7.

## Idea

A picked value is described by its set of digits, a 10-bit mask (a value with a repeated digit can never be picked). Picks are compatible exactly when their masks are disjoint. For a subtree we keep `best[mask]`: the largest sum of a valid pick whose digits are exactly `mask` (or -1). Combining two disjoint parts of the tree is a "disjoint-mask max-plus" merge:

`res[a | b] = max(A[a] + B[b])` for `a & b == 0`.

Enumerating, for each reachable `a`, all submasks `b` of its complement costs at most 3^10 ≈ 59 000 per merge, and much less when one side is sparse (we iterate over the sparser array). The node's own table starts with `{0: 0, mask(val): val}`, then each child's table is merged in. The node's score is the maximum entry.

## Steps

1. Build children lists and a BFS order; process nodes in reverse order so children come first.
2. For node `u`, start `cur` with `cur[0] = 0` and `cur[mask(vals[u])] = vals[u]` if the value has distinct digits.
3. Merge each child's table into `cur` with the disjoint-mask merge.
4. Add `max(cur)` to the total; store `cur` for the parent.
5. Return the total modulo 1e9+7 (sums need 64-bit integers before the modulo).

## Complexity

- **Time:** O(n · 3^10) in the worst case.
- **Space:** O(n · 2^10) for the tables (children's tables are released after merging).
