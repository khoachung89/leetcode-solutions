# 2772. Apply Operations to Make All Array Elements Equal to Zero

**Difficulty:** Medium · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/apply-operations-to-make-all-array-elements-equal-to-zero/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation picks a contiguous window of exactly `k` elements and lowers each of them by 1. Decide whether some sequence of operations can turn every element into 0.

## Idea

Look at the leftmost index. Only windows that start there can still lower it (windows starting further left are already decided), so if it holds value `v` after earlier windows, exactly `v` windows must start there: fewer leaves it positive, more makes it negative. This greedy choice is forced at every index from left to right. To apply "subtract `v` from the next `k` elements" in O(1), keep a running total of active subtractions and a difference array that records where each batch of windows ends.

## Steps

1. `active = 0`, `diff` of length `n + 1` filled with 0.
2. For each index `i`:
   - `active += diff[i]` (drop windows that ended before `i`).
   - `need = nums[i] - active`. If `need < 0`, return false.
   - If `need > 0`: if `i + k > n` there is no room for a window, return false; otherwise `active += need` and `diff[i + k] -= need`.
3. Return true.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the difference array.
