# 3489. Zero Array Transformation IV

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/zero-array-transformation-iv/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each query `[l, r, val]` lets us pick any subset of indices in `[l, r]` and subtract `val` from each of them. Find the smallest `k` such that, using only the first `k` queries, every element can be brought to exactly zero; `-1` if no prefix works.

## Idea

The choices for different indices are independent: a query can be used on index `i` and skipped on index `j`. So index `i` becomes zero after the first `k` queries exactly when `nums[i]` is a subset sum of the `val`s of the queries among the first `k` that cover `i`.

For each index run a 0/1 knapsack over the queries in order, tracking which sums up to `nums[i]` are reachable, and stop at the first query after which `nums[i]` is reachable. The answer is the largest such stopping point over all indices (or `-1` if some index never gets there). An index that is already zero needs `0` queries.

## Steps

1. For each index `i` with `nums[i] > 0`: start with `reach = {0}`.
2. Walk the queries; when query `k` covers `i`, add `val` to every reachable sum (largest first, as in 0/1 knapsack).
3. Record the first `k + 1` with `nums[i]` reachable; if none, return `-1`.
4. Return the maximum over all indices.

## Complexity

- **Time:** O(n · q · V), where V is the largest value (at most 10 · 1000 · 1000).
- **Space:** O(V).
