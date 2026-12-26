# 1962. Remove Stones to Minimize the Total

**Difficulty:** Medium · **Tags:** Array, Greedy, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/remove-stones-to-minimize-the-total/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We may perform exactly `k` operations; each one picks a pile and throws away the floor of half its stones. Return the smallest total number of stones that can remain.

## Idea

An operation on a pile of size `x` removes `floor(x / 2)` stones, which grows with `x`. So each operation should hit the currently largest pile: a classic max-heap greedy. Since pile sizes are small (at most 10^4), a bucket array indexed by size works as the max-heap: walk sizes from large to small, and at size `v` halve as many piles of that size as `k` allows in one batch, moving them to bucket `v - floor(v / 2)`, which is smaller than `v`, so the walk never has to go back up. Piles of size 1 cannot shrink, so the walk stops there.

## Steps

1. Count piles per size in `cnt`.
2. Starting at the largest size `v`, while `v > 1` and `k > 0`: if `cnt[v] > 0`, halve `t = min(cnt[v], k)` of them (move them to bucket `v - v / 2`, subtract `t` from `k`); once bucket `v` is empty, move to `v - 1`.
3. Return the sum of `size * count` over the buckets.

## Complexity

- **Time:** O(n + M), where M is the largest pile size (each bucket is emptied at most once per batch, and `k` only shrinks). The heap version is O(n + k log n).
- **Space:** O(M) for the buckets.
