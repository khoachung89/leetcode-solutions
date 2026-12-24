# 3505. Minimum Operations to Make Elements Within K Subarrays Equal

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, Dynamic Programming, Sliding Window, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-elements-within-k-subarrays-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an array, a window size `x` and a count `k`, you may add or subtract 1 from elements. Find the fewest such steps so that at least `k` non-overlapping windows of length exactly `x` each consist of equal values.

## Idea

Two independent parts.

1. **Cost of one window.** Making `x` numbers equal with +/-1 steps costs least when they all move to their median, and the cost is the sum of distances to the median. As the window slides we need the median and the sums on both sides of it. A Fenwick tree over the compressed values that stores counts and sums answers both: walk down the tree to find the `ceil(x / 2)`-th smallest value, then one prefix query gives the count `c` and sum `S` of values up to the median, so the cost is `med * c - S + (total - S) - med * (x - c)`.
2. **Choosing windows.** With `cost[i]` known for every start, pick `k` non-overlapping windows with the smallest total: `dp[j][i] = min(dp[j][i - 1], dp[j - 1][i - x] + cost[i - x])`, where `dp[j][i]` uses `j` windows inside the first `i` elements. `k` is at most 15, so this is cheap.

## Steps

1. Compress the values and build Fenwick trees for counts and sums.
2. Slide a window of size `x`; for each full window find the median by descending the Fenwick tree and compute its cost.
3. Run the DP `k` rounds over prefix lengths, each round using the previous one.
4. Return `dp[k][n]`.

## Complexity

- **Time:** O(n log n + n * k).
- **Space:** O(n).
