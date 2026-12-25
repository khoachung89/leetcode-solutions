# 2780. Minimum Index of a Valid Split

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-index-of-a-valid-split/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array has a dominant value, one that fills more than half of it. Find the smallest index `i` at which cutting the array into `[0..i]` and `[i+1..n-1]` leaves the same value dominant in both halves, or return `-1`.

## Idea

If a value is dominant in both parts, it fills more than half of each, so more than half of the whole: it must be the array's own dominant value. So find that value once (Boyer-Moore voting, or a counter) with its total count, then sweep the cut from left to right keeping how many copies sit on the left. The right part's count is the total minus that, and each cut is checked in O(1).

## Steps

1. Find the dominant value `d` (Boyer-Moore vote) and its total count.
2. Sweep `i` from 0 to `n - 2`, adding 1 to `left` whenever `nums[i] == d`.
3. If `2 * left > i + 1` and `2 * (total - left) > n - i - 1`, return `i`.
4. Return `-1`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
