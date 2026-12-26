# 1937. Maximum Number of Points with Cost

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-points-with-cost/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

From each row of an `m x n` grid of non-negative scores pick one cell and collect its score. Moving from column `c1` in one row to column `c2` in the next row costs `|c1 - c2|`. Maximise total score minus total cost.

## Idea

The natural DP is `dp[r][c] = points[r][c] + max over k of (dp[r-1][k] - |k - c|)`, which costs O(n^2) per row and is too slow when `n` is 10^5.

Split the absolute value by side. For `k <= c` the term is `dp[k] + k - c`, for `k >= c` it is `dp[k] - k + c`. Define

- `left[c] = max over k <= c of (prev[k] - (c - k))`, which satisfies `left[c] = max(left[c-1] - 1, prev[c])`;
- `right[c] = max over k >= c of (prev[k] - (k - c))`, which satisfies `right[c] = max(right[c+1] - 1, prev[c])`.

Each running maximum loses 1 per step it travels, exactly the move cost. Then `dp[r][c] = points[r][c] + max(left[c], right[c])`, O(n) per row.

Totals can exceed 32 bits (up to 10^5 rows of 10^5), so C# returns `long`, as LeetCode's signature does.

## Steps

1. `prev = points[0]`.
2. For each next row: build `left` from left to right and `right` from right to left as above, then `cur[c] = row[c] + max(left[c], right[c])`; set `prev = cur`.
3. Return the maximum of `prev`.

## Complexity

- **Time:** O(m * n).
- **Space:** O(n) for the three rolling arrays.
