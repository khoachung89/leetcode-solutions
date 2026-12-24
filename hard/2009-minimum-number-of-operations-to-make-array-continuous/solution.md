# 2009. Minimum Number of Operations to Make Array Continuous

**Difficulty:** Hard · **Tags:** Array, Hash Table, Binary Search, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-make-array-continuous/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array of length `n` is "continuous" when its values are all distinct and its maximum minus its minimum is `n - 1`, i.e. it is some block of `n` consecutive integers in any order. One operation overwrites any element with any integer. Find the fewest operations that make the array continuous.

## Idea

Turn the question around: maximise the number of elements we keep. The final array is a block `[L, L + n - 1]`, and we can keep at most one copy of every original value that falls inside it; everything else is rewritten to fill the gaps. Some optimal block starts at a kept value (shift it right until its left end hits one), so we only try `L` equal to each distinct value. Over the sorted distinct values, the values inside `[L, L + n - 1]` form a contiguous window whose right end only moves forward as `L` grows: a classic two-pointer sliding window.

## Steps

1. Deduplicate and sort the values.
2. For each index `left`, advance `right` while `vals[right] <= vals[left] + n - 1`.
3. `right - left` values can stay; track the maximum `keep`.
4. Return `n - keep`.

## Complexity

- **Time:** O(n log n) for sorting; the window itself is O(n).
- **Space:** O(n) for the distinct values.
