# 4112. Maximize Score After Zeroing Subtrees

**Difficulty:** Medium · **Tags:** none listed · [Problem on LeetCode](https://leetcode.com/problems/maximize-score-after-zeroing-subtrees/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
In a rooted tree every internal node wipes out (sets to zero) the scores of one child's whole subtree: optionally when its `op` is 0, compulsorily when its `op` is 1. Choose the wiped children to make the total remaining score as large as possible.

## Idea
Wiping is idempotent and the order of processing does not matter: the final zero set is simply the union of the chosen child subtrees. Once a child subtree is wiped, whatever happens inside it no longer matters.

So let `best[u]` be the largest remaining sum inside `u`'s subtree when `u` itself has not been wiped by an ancestor. Each child `v` of `u` contributes either `best[v]` (kept) or `0` (wiped), and `u` may wipe at most / exactly one child:

- start from `score[u] + sum of best[v]`;
- the cheapest child to sacrifice is the one with the smallest `best[v]`, so subtract that smallest value when `op[u] == 1`, and when `op[u] == 0` subtract it only if it is negative.

Leaves keep their own score. The answer is `best[root]`.

## Steps
1. Build child lists from `parent` and a BFS order from the root.
2. In reverse BFS order compute `best[u]` as above.
3. Return `best[0]`.

## Complexity
- **Time:** O(n).
- **Space:** O(n).
