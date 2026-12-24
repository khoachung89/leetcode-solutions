# 3989. Maximum Consistent Columns in a Grid

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/maximum-consistent-columns-in-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Delete some columns of a grid (keeping at least one and their order) so that, in every row, each pair of neighbouring kept columns differs by at most `limit`. Return the most columns that can stay.

## Idea
Only neighbouring kept columns are compared, so the kept columns form a chain where each consecutive pair is "compatible": every row's difference is within `limit`. This is a longest-increasing-subsequence-style DP on columns.

`best[j]` is the longest chain ending at column `j`: `1 + max(best[i])` over `i < j` compatible with `j`. Checking compatibility costs `O(m)`, giving `O(n^2 * m)`, about 15 million steps for 250 x 250. We skip the check when `best[i] + 1` cannot improve `best[j]`.

Compatibility is not transitive (columns 0 and 2 may be fine while 0-1 is not), which is why we need the pairwise DP instead of a greedy sweep.

## Steps
1. `best[j] = 1` for every column.
2. For `j` from left to right and every `i < j`: if `best[i] + 1 > best[j]` and all rows satisfy `|grid[r][j] - grid[r][i]| <= limit`, set `best[j] = best[i] + 1`.
3. Return the largest `best[j]`.

## Complexity
- **Time:** O(n^2 * m).
- **Space:** O(n).
