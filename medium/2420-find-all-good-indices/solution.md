# 2420. Find All Good Indices

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/find-all-good-indices/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An index `i` (with `k` elements on each side) is good when the `k` elements just before it never go up and the `k` elements just after it never go down. The element at `i` itself is not part of either check. Return all good indices in increasing order.

## Idea

Checking `2k` elements per index costs O(n * k). Instead, precompute run lengths:

- `dec[i]`: how many elements end at `i` in a non-increasing run (`dec[i] = dec[i-1] + 1` when `nums[i] <= nums[i-1]`, else 1);
- `inc[i]`: how many elements start at `i` in a non-decreasing run, built from the right.

The `k` elements before `i` are non-increasing exactly when `dec[i-1] >= k`, and the `k` elements after are non-decreasing exactly when `inc[i+1] >= k`. Each index is then checked in O(1).

## Steps

1. Fill `dec` from left to right.
2. Fill `inc` from right to left.
3. For `i` from `k` to `n - k - 1`, keep `i` if `dec[i-1] >= k` and `inc[i+1] >= k`.

## Complexity

- **Time:** O(n), three linear passes.
- **Space:** O(n) for the two run arrays.
