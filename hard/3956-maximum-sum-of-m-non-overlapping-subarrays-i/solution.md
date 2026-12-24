# 3956. Maximum Sum of M Non-Overlapping Subarrays I

**Difficulty:** Hard · **Tags:** Array, Binary Search, Dynamic Programming, Queue, Sliding Window, Prefix Sum, Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/maximum-sum-of-m-non-overlapping-subarrays-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Choose between 1 and `m` disjoint subarrays, each of length between `l` and `r`, so that their total sum is as large as possible.

## Idea
First handle the "at least one" rule. Let `best1` be the best sum of a single allowed subarray. If `best1 <= 0`, every allowed subarray has a non-positive sum, so adding more can only hurt and the answer is `best1`. Otherwise the best plan with "at most `m`" subarrays is positive and automatically uses at least one.

For the "at most `m`" problem use a layered DP over prefix sums `P`. Let `f_j[i]` be the best total using at most `j` subarrays inside the first `i` elements. Either element `i-1` is not the end of a chosen subarray (`f_j[i-1]`), or a subarray of length `L` in `[l, r]` ends there:

`f_j[i] = max(f_j[i-1], P[i] + max over t in [i-r, i-l] of (f_{j-1}[t] - P[t]))`.

The inner maximum is over a window that slides right as `i` grows, so a monotonic deque gives it in amortised O(1). With `n <= 1000` the `m` layers of O(n) each are fast enough.

## Steps
1. Build prefix sums and compute `best1` with a sliding-window minimum of `P`; return it if it is not positive.
2. Start with `f_0 = 0` everywhere.
3. For each layer, sweep `i = 1..n`, push `t = i - l` into the deque (keeping keys `f_{j-1}[t] - P[t]` decreasing), drop indexes below `i - r`, and apply the recurrence.
4. Return `f_m[n]`.

## Complexity
- **Time:** O(n * m).
- **Space:** O(n).
