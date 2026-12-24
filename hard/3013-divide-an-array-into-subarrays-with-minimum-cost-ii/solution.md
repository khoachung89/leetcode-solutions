# 3013. Divide an Array Into Subarrays With Minimum Cost II

**Difficulty:** Hard · **Tags:** Array, Hash Table, Sliding Window, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut the array into `k` contiguous parts, paying the first element of each part. The second part and the last part must start at most `dist` apart. Minimise the total cost.

## Idea

`nums[0]` is always paid. The other `k - 1` parts start at increasing indexes `i1 < ... < i(k-1)` in `1..n-1` with `i(k-1) - i1 ≤ dist`. Any `k - 1` indexes inside a window of length `dist + 1` are allowed, so the question becomes: over all windows `[s, s + dist]` of indexes `1..n-1`, what is the smallest sum of the `k - 1` smallest values in the window?

Slide the window one step at a time (one value leaves, one enters) and keep a structure that answers "sum of the `t` smallest values" quickly. We use two Fenwick trees indexed by the rank of each element (sorted by value, ties by index, so ranks are unique): one counts the elements present, the other sums their values. Descending the Fenwick tree by powers of two finds the `t`-th smallest element and accumulates the sum of everything before it in O(log n).

## Steps

1. Rank indexes `1..n-1` by `(value, index)`.
2. Insert the first window `1..dist+1`; record the sum of its `k - 1` smallest values.
3. For each next window, remove index `s - 1`, insert index `s + dist`, query again, keep the minimum.
4. Return `nums[0]` plus that minimum.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n).
