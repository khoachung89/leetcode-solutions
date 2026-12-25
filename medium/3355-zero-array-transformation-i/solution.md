# 3355. Zero Array Transformation I

**Difficulty:** Medium · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/zero-array-transformation-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each query is a range; it lets you subtract 1 from any chosen indexes inside that range. Applying all queries in order, decide whether the array can end as all zeros.

## Idea

Indexes are independent: index `i` can be lowered by at most the number of queries whose range contains it, and any smaller amount is also possible (just do not select it). So the answer is yes exactly when every `nums[i]` is at most its coverage count. Coverage counts for all indexes come from a difference array: +1 at `l`, -1 at `r + 1`, then a running sum.

## Steps

1. For each query add 1 at `diff[l]` and subtract 1 at `diff[r + 1]`.
2. Sweep `i` from left to right keeping the running sum `cover`.
3. If `cover < nums[i]` anywhere, return false; otherwise true.

## Complexity

- **Time:** O(n + q).
- **Space:** O(n).
