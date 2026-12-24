# 1224. Maximum Equal Frequency

**Difficulty:** Hard · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/maximum-equal-frequency/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the longest prefix of the array from which you can delete exactly one element so that every value still present occurs the same number of times. (If the deletion leaves nothing, that also counts.)

## Idea

Keep two tables as the prefix grows: `count[value]` and `freqCount[f]`, the number of distinct values that occur exactly `f` times, plus the largest frequency `maxF`. A prefix of length `L` works in exactly three shapes:

1. **Every value occurs once** (`maxF == 1`): delete any element.
2. **All values occur `maxF` times except one value that occurs once**: `freqCount[maxF] * maxF + 1 == L`. Deleting that single element leaves equal counts.
3. **One value occurs `maxF` times and all others `maxF - 1` times**: `freqCount[maxF - 1] * (maxF - 1) + maxF == L`. Deleting one copy of the frequent value levels everything. This also covers a prefix made of a single repeated value (`freqCount[maxF - 1]` is 0, so the test is `maxF == L`).

The two sums use the fact that all frequencies add up to `L`: if the listed groups already account for every element, no other frequency exists.

## Steps

1. For each `x` at index `i`, move `x` from frequency `old` to `old + 1` in `freqCount` (skip the decrement when `old` is 0) and update `maxF`.
2. With `L = i + 1`, if any of the three conditions holds, record `L` as the answer.
3. Return the last recorded length.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the two tables.
