# 3762. Minimum Operations to Equalize Subarrays

**Difficulty:** Hard · **Tags:** Array, Math, Binary Search, Binary Indexed Tree, Segment Tree, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-equalize-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation adds or subtracts `k` from an element of a subarray. For each query `[l, r]`, return the fewest operations that make every element of `nums[l..r]` equal, or `-1` if it cannot be done.

## Idea

Adding or subtracting `k` never changes a value modulo `k`, so all elements of the range must share one remainder; otherwise the answer is `-1`. A prefix count of neighbours with different remainders answers that in O(1).

When the remainders agree, moving `x` to `t` costs `|x - t| / k` operations, so we minimise the sum of absolute differences: the target is the median of the range, and the cost is `(med * below_count - below_sum) + (above_sum - med * above_count)`, divided by `k`.

We need the median and the sums on either side of it for arbitrary ranges. A persistent segment tree over the value ranks gives this: version `i` holds the first `i` elements, so the difference of versions `r + 1` and `l` describes exactly the range. Walking down both versions together finds the median and accumulates the count and sum of the smaller values in O(log n).

## Steps

1. Precompute `brk[i]`, the number of neighbouring pairs up to `i` with different remainders mod `k`.
2. Compress the values and build a persistent segment tree, one version per prefix, storing a count and a sum per node.
3. For a query, return `-1` if `brk[r] - brk[l] > 0`.
4. Otherwise walk versions `r + 1` and `l` down to the `(size / 2)`-th smallest value, adding up the count and sum of everything to its left.
5. Compute the total distance to the median from those numbers and the range sum, and divide by `k`.

## Complexity

- **Time:** O((n + q) log n)
- **Space:** O(n log n) for the persistent tree
