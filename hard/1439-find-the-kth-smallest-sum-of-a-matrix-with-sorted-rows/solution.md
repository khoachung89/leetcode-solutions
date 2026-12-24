# 1439. Find the Kth Smallest Sum of a Matrix With Sorted Rows

**Difficulty:** Hard · **Tags:** Array, Binary Search, Heap (Priority Queue), Matrix · [Problem on LeetCode](https://leetcode.com/problems/find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick one element from every row of a matrix whose rows are sorted; among all such picks, return the k-th smallest total.

## Idea

There are n^m picks, far too many. But we only care about the k smallest, and that set behaves well when rows are added one at a time.

Suppose `S` is the list of all partial sums over the first `i` rows. Any final sum in the overall top k starts from a partial sum that is itself in the top k of `S`: if a partial sum `t` had k partial sums smaller than or equal to it, each of them plus the same later picks would give k full sums no larger than the one built on `t`, pushing it out of the top k. So after each row it is safe to keep only the k smallest partial sums.

Merging one row then means combining at most k partial sums with n row values (at most 200 · 40 = 8000 candidates), sorting and cutting back to k.

## Steps

1. `sums = [0]`.
2. For each row: form every `s + x` with `s` in `sums` and `x` in the row, sort, keep the first `k`.
3. Return `sums[k - 1]`.

## Complexity

- **Time:** O(m · k·n · log(k·n)), about 40 · 8000 · 13 operations at the limits.
- **Space:** O(k·n) for one row's candidates.

A heap-based merge of two sorted lists (as in "Find K Pairs with Smallest Sums") or a binary search on the answer with a counting DFS are alternatives; the sort-and-trim version is the simplest and fast enough.
