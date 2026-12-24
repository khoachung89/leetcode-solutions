# 3957. Maximum Sum of M Non-Overlapping Subarrays II

**Difficulty:** Hard · **Tags:** Array, Binary Search, Dynamic Programming, Queue, Sliding Window, Prefix Sum, Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/maximum-sum-of-m-non-overlapping-subarrays-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
The same task as part I (pick 1 to `m` disjoint subarrays of length in `[l, r]` with the largest total), but now `n` and `m` go up to `10^5`, so the O(n * m) layered DP is too slow.

## Idea
Let `g(j)` be the best total with exactly `j` subarrays. This function is concave: each extra subarray adds less than the previous one. That is exactly the setting of the **Aliens trick** (Lagrangian relaxation, also called WQS binary search): instead of limiting the count, charge a penalty `lam` for every chosen subarray and solve the unconstrained problem

`max over any selection of (sum - lam * count)`,

which needs only one O(n) DP (the part I recurrence without the layer index, done with a monotonic deque). A larger penalty never increases the number of subarrays in the optimum. Breaking ties toward fewer subarrays, find the smallest `lam >= 0` whose optimum uses at most `m` subarrays; then `g(m) = value + lam * m`, and by concavity that is also the best over all counts up to `m`.

As in part I, if the best single subarray `best1` is not positive the answer is `best1`. If the penalty-free optimum already uses at most `m` subarrays, it is the answer. Otherwise binary search `lam` in `[0, best1]`: with `lam = best1` no subarray is worth taking.

## Steps
1. Prefix sums; `best1` via a sliding-window minimum; return it if `best1 <= 0`.
2. `run(lam)`: DP `dp[i] = best (value, count)` for the first `i` elements, comparing by larger value and then smaller count, with a deque over `t in [i-r, i-l]` keyed by `dp[t].value - P[t]`.
3. If `run(0)` uses at most `m` subarrays, return its value.
4. Binary search the smallest `lam` with count `<= m` and return `value + lam * m`.

## Complexity
- **Time:** O(n log V) where `V` is the largest subarray sum (about `10^10`, so about 34 DP runs).
- **Space:** O(n).
