# 3826. Minimum Partition Score

**Difficulty:** Hard · **Tags:** Array, Binary Search, Divide and Conquer, Dynamic Programming, Queue, Prefix Sum, Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/minimum-partition-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut an array of positive integers into exactly `k` contiguous non-empty pieces. A piece with sum `s` costs `s(s+1)/2`; minimise the total cost.

## Idea

The plain DP is `dp[j][i] = min over p < i of dp[j-1][p] + cost(p, i)`, where `cost(p, i)` uses the prefix-sum difference `S[i] - S[p]`. That is O(k·n²), up to 10^9 steps for `n = k = 1000`: too slow.

The cost is a **convex** function of the piece sum, and the prefix sums strictly increase (all values are positive). A convex function of `S[i] - S[p]` satisfies the quadrangle inequality, which implies that the best split point `opt(i)` for layer `j` never moves left as `i` grows. That monotonicity is what **divide and conquer optimization** needs:

- compute `dp[j][mid]` for the middle `i` by scanning its allowed range of `p`, remembering the best `p*`;
- every `i < mid` only needs `p <= p*`, every `i > mid` only `p >= p*`; recurse on both halves.

Each recursion level scans O(n) candidates in total and there are O(log n) levels, so a layer costs O(n log n).

## Steps

1. Build prefix sums; layer 1 is `dp[1][i] = cost(0, i)`.
2. For `j = 2..k`, fill `dp[j][i]` for `i = j..n` with `solve(lo, hi, optlo, opthi)`: take `mid`, try `p` from `optlo` to `min(mid - 1, opthi)`, store the best value and its `p*`, recurse into `(lo, mid - 1, optlo, p*)` and `(mid + 1, hi, p*, opthi)`. Starting with `optlo = j - 1` keeps every candidate `p` a valid state of the previous layer.
3. Return `dp[k][n]`.

The largest possible cost, `f(10^7) ≈ 5·10^13`, fits in 64-bit integers and is still exact in a JavaScript double.

## Complexity

- **Time:** O(k · n log n).
- **Space:** O(n), two layers.
