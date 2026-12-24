# 1617. Count Subtrees With Max Distance Between Cities

**Difficulty:** Hard · **Tags:** Dynamic Programming, Bit Manipulation, Tree, Enumeration, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/count-subtrees-with-max-distance-between-cities/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`n` cities (numbered from 1) form a tree. A subtree here is any set of cities that stays connected using only roads between its own members. For every `d` from 1 to `n - 1`, count the subtrees whose largest distance between two of their cities is exactly `d`.

## Idea

`n` is at most 15, so there are at most 2^15 = 32768 subsets of cities: we can afford to look at every one of them. Two facts make each check cheap:

- **Connectivity by counting edges.** Any set of `k` nodes of a tree is a forest; it is connected exactly when it contains `k - 1` tree edges. So a subset is a valid subtree iff the number of edges with both ends inside equals `k - 1`.
- **Distances do not change.** In a tree the path between two nodes is unique, and in a connected subset that path stays inside the subset. So the subset's diameter is just the largest precomputed tree distance between two of its nodes.

Precompute all-pairs distances once with Floyd-Warshall (or a BFS from each node).

## Steps

1. Build the distance matrix with Floyd-Warshall.
2. For each bitmask with at least two bits set:
   - count edges whose two ends are both in the mask; skip the mask unless the count is `size - 1`;
   - take the largest `dist[a][b]` over pairs in the mask and add 1 to `ans[d - 1]`.
3. Return `ans`.

## Complexity

- **Time:** O(2^n · n²), about 7 million steps for `n = 15`.
- **Space:** O(n²) for the distance matrix.
