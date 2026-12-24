# 3261. Count Substrings That Satisfy K-Constraint II

**Difficulty:** Hard · **Tags:** Array, String, Binary Search, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same validity rule as part I (at most `k` zeros or at most `k` ones), but now many queries `[l, r]` each ask how many valid substrings lie fully inside `s[l..r]`. Return one count (64-bit) per query.

## Idea

Run the part I sliding window once and record `left[e]`: the smallest start that makes `s[start..e]` valid. It never decreases. For a query `[l, r]`, an end `e` contributes `e - max(left[e], l) + 1` substrings.

Split the ends in two groups:

- Ends where `left[e] <= l`: every start from `l` works, so they contribute `1 + 2 + ... + m` where `m` is how many such ends there are. Because `left` is non-decreasing, these ends are a prefix `l..j-1`, where `j = min(r + 1, first[l])` and `first[l]` is the first end with `left[e] > l`.
- Ends `j..r`: here `left[e] > l`, so the contribution is just `e - left[e] + 1`, the same as in the whole string. A prefix sum over that quantity answers the range in O(1).

`first[l]` for every `l` comes from one more two-pointer pass (or a binary search on `left`).

## Steps

1. Sliding window to fill `left[e]` for every end.
2. `pre[e + 1] = pre[e] + (e - left[e] + 1)`.
3. Two pointers: `first[l]` = first `e` with `left[e] > l` (`n` if none).
4. For each query: `j = min(r + 1, first[l])`, `m = j - l`, answer `m * (m + 1) / 2 + pre[r + 1] - pre[j]`.

## Complexity

- **Time:** O(n + q).
- **Space:** O(n).
