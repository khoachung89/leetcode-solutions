# 795. Number of Subarrays with Bounded Maximum

**Difficulty:** Medium · **Tags:** Array, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/number-of-subarrays-with-bounded-maximum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the contiguous non-empty subarrays whose largest element lies between `left` and `right` inclusive.

## Idea

Fix the right end `j` of the subarray. Its start `i` must satisfy two conditions:

- no element in `[i, j]` exceeds `right`, so `i` is after `lastBig`, the most recent index with a value above `right`;
- at least one element in `[i, j]` is at least `left`, so `i` is at or before `lastIn`, the most recent index with a value of at least `left`.

Every value above `right` is also at least `left`, so `lastIn >= lastBig` always, and the valid starts are exactly `lastBig + 1 .. lastIn`: `lastIn - lastBig` of them (zero when no in-range value has appeared since the last big one). Add that for every `j`.

## Steps

1. `lastBig = lastIn = -1`, `total = 0`.
2. For each index `j`: if `nums[j] > right` set `lastBig = j`; if `nums[j] >= left` set `lastIn = j`.
3. Add `lastIn - lastBig` to `total`.
4. Return `total`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
