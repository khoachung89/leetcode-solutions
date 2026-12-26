# 2201. Count Artifacts That Can Be Extracted

**Difficulty:** Medium · **Tags:** Array, Hash Table, Simulation · [Problem on LeetCode](https://leetcode.com/problems/count-artifacts-that-can-be-extracted/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rectangular artifacts are buried in an `n x n` grid, and a list of cells has been excavated. Count the artifacts whose every cell has been excavated.

## Idea

Each artifact covers at most 4 cells, and artifacts do not overlap. So the simplest check is also fast: put every excavated cell in a hash set (encoded as the single number `r * n + c`), then, for each artifact, test every cell of its rectangle against the set. The artifact counts when none of its cells is missing.

## Steps

1. Build a set holding `r * n + c` for every excavated cell.
2. For each artifact `[r1, c1, r2, c2]`, loop over rows `r1..r2` and columns `c1..c2`.
3. If every cell is in the set, add one to the answer.

## Complexity

- **Time:** O(D + A), where D is the number of excavated cells and A the number of artifacts (each covers at most 4 cells).
- **Space:** O(D) for the set.
