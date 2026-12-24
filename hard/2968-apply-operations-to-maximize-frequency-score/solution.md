# 2968. Apply Operations to Maximize Frequency Score

**Difficulty:** Hard · **Tags:** Array, Binary Search, Sliding Window, Sorting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/apply-operations-to-maximize-frequency-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We may spend at most `k` unit steps, each one raising or lowering a single element by 1. Afterwards, the score is how often the most common value occurs. Find the largest score we can reach.

## Idea

Elements we make equal should be close in value, so after sorting the best group is always a contiguous window. To make a window equal at minimum cost we move everything to its **median** (sum of absolute deviations is minimised there), and with prefix sums that cost is O(1):

- left half: `a[m] * (m - l) - (pre[m] - pre[l])`
- right half: `(pre[r+1] - pre[m+1]) - a[m] * (r - m)`

Shrinking a window never makes it more expensive, so a sliding window works: extend `r`, and advance `l` while the cost exceeds `k`.

## Steps

1. Sort and build prefix sums.
2. For each `r`, while `cost(l, r) > k`, increment `l`.
3. Track the largest `r - l + 1`.

## Complexity

- **Time:** O(n log n) for sorting, O(n) for the window.
- **Space:** O(n) for the sorted copy and prefix sums.

Costs reach about 10^14, so use 64-bit integers.
