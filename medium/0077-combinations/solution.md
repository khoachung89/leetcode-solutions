# 77. Combinations

**Difficulty:** Medium · **Tags:** Backtracking · [Problem on LeetCode](https://leetcode.com/problems/combinations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given `n` and `k`, list every way to choose `k` different numbers from `1..n`. Order inside a choice does not matter, so `[1, 2]` and `[2, 1]` are the same choice; the list may be returned in any order.

## Idea

Build each choice in increasing order. Then every combination is produced exactly once: after picking `i`, the next number is chosen only from `i + 1..n`. This is a depth-first search over a tree whose depth is `k`.

**Pruning:** if the current path still needs `r = k - len(path)` numbers, the next pick can be at most `n - r + 1`; anything larger leaves too few numbers to finish. Cutting those branches means every leaf we reach is a real answer, so no time is wasted on dead ends.

```
start=1          []
              /   |   \
           [1]   [2]   [3]          (n = 4, k = 2: 4 is pruned at this level)
          / | \   | \    \
      [1,2][1,3][1,4][2,3][2,4][3,4]
```

## Steps

1. `backtrack(start)`:
   - If the path has `k` numbers, save a copy and return.
   - For `i` from `start` to `n - (k - len(path)) + 1`: push `i`, recurse with `i + 1`, pop `i`.
2. Call `backtrack(1)` and return the saved lists.

## Complexity

- **Time:** O(k · C(n, k)): there are C(n, k) answers and copying each costs O(k); pruning keeps the internal nodes within the same bound.
- **Space:** O(k) for the recursion and the path, besides the output.
