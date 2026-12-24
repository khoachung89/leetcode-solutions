# 3165. Maximum Sum of Subsequence With Non-adjacent Elements

**Difficulty:** Hard · **Tags:** Array, Divide and Conquer, Dynamic Programming, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/maximum-sum-of-subsequence-with-non-adjacent-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each query overwrites one element of the array. After every query, find the largest sum of a subsequence with no two adjacent indexes (the empty subsequence, sum 0, is allowed). Return the sum of these answers modulo 10^9 + 7.

## Idea

Without updates this is House Robber, a linear DP. Rerunning it after each update costs O(n) per query, too slow for 5 * 10^4 queries. Make the DP mergeable instead: for any segment store four values, by whether its first and last elements are allowed to be taken:

- `f11`: no restriction, `f10`: last element excluded, `f01`: first excluded, `f00`: both excluded.

Two adjacent segments `L` and `R` can be joined as long as `L`'s last and `R`'s first are not both taken, i.e. one of them is in an "excluded" state:

- `f11 = max(L.f10 + R.f11, L.f11 + R.f01)`, and similarly for the other three by fixing the outer ends.

A leaf `v` has `f11 = max(v, 0)` and the other three 0. Put these in a segment tree; an update rewrites one leaf and recomputes its O(log n) ancestors, and the answer is the root's `f11`.

## Steps

1. Build an iterative segment tree (size a power of two; padding leaves are all zeros, which are neutral) with the four arrays.
2. For each query `(pos, x)`: set leaf `pos` to `f11 = max(x, 0)`, recompute its ancestors with the merge rule, add the root's `f11` to the total modulo 10^9 + 7.
3. Return the total.

## Complexity

- **Time:** O(n + q log n).
- **Space:** O(n).
