# 4054. Count Shadow Pairs I

**Difficulty:** Medium · **Tags:** Array, Stack, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/count-shadow-pairs-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count index pairs `i < j` with `nums[i] < nums[j]` such that no index strictly between them holds a value smaller than `nums[i]`.

## Idea
Fix the left index `i`. Walking right from `i`, the pairs stay allowed until the first index `s` holding a value strictly smaller than `nums[i]`; from `s` on, every partner is blocked by `s`. So the partners of `i` are exactly the indices in `(i, s)` with a value strictly larger than `nums[i]`.

Inside `(i, s)` nothing is smaller than `nums[i]`, so every index there holds a value either equal to `nums[i]` or larger. The count of larger ones is the length of the window minus the number of equal values in it.

`s` is the classic "next smaller element", found for all `i` with one monotonic stack. The equal values are counted with the sorted index list of `nums[i]` and a binary search.

## Steps
1. Compute `next[i]`, the first index after `i` with a strictly smaller value (`n` if none), with an increasing stack.
2. Group indices by value (each list is sorted).
3. For each `i`: the window is `(i, next[i])`; count the indices of value `nums[i]` inside it by binary search; add `(next[i] - i - 1) - equal`.

## Complexity
- **Time:** O(n log n).
- **Space:** O(n).
