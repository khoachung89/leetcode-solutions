# 4128. Weighted Range Sum Queries

**Difficulty:** Hard · **Tags:** Array, Binary Indexed Tree, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/weighted-range-sum-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Handle a stream of two kinds of queries on an array: point assignment `nums[idx] = val`, and a range query that returns `1*nums[l] + 2*nums[l+1] + ... + (r-l+1)*nums[r]`. Return the answers of the range queries in order.

## Idea
The weight of `nums[i]` in a query is `i - l + 1`, which depends on the query's `l`. Split it into a part that depends only on `i` and a part that depends only on `l`:

`sum (i - l + 1) * nums[i] = sum i * nums[i] - (l - 1) * sum nums[i]` over `i` in `[l, r]`.

Both sums are ordinary range sums, of the arrays `nums[i]` and `i * nums[i]`. Keep each in a Fenwick tree (binary indexed tree): a point assignment becomes a point update by `delta = val - old` (and `i * delta` in the second tree), and each range sum is a difference of two prefix sums. Values reach about `10^15`, so use 64-bit integers (still exact as JavaScript numbers, below `2^53`).

## Steps
1. Build two Fenwick trees over `nums[i]` and `i * nums[i]`, and keep a copy of the current values.
2. For `[1, idx, val]`: `delta = val - a[idx]`, store `val`, add `delta` at `idx` to the first tree and `idx * delta` to the second.
3. For `[2, l, r]`: `S` = range sum of the first tree, `W` = range sum of the second; append `W - (l - 1) * S`.

## Complexity
- **Time:** O((n + q) log n).
- **Space:** O(n).
