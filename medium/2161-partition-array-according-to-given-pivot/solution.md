# 2161. Partition Array According to Given Pivot

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Simulation · [Problem on LeetCode](https://leetcode.com/problems/partition-array-according-to-given-pivot/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rearrange an array (which contains the pivot value) so that values below the pivot come first, then every copy of the pivot, then values above it. Within the "below" group and within the "above" group the original order must be kept.

## Idea

This is a *stable* three-way partition. The in-place swap partition used by quicksort is not stable, so build a new array. The smaller values, read left to right, can be written from the front; the larger values, read right to left, can be written from the back; both runs keep their original order. Whatever is left in the middle is the pivot block, so pre-filling the result with the pivot handles it for free. Both pointers move in the same single loop.

## Steps

1. Create `result` of length `n` filled with `pivot`; `lo = 0`, `hi = n - 1`.
2. For `i` from 0 to `n - 1`:
   - if `nums[i] < pivot`, write it at `result[lo++]`;
   - with `j = n - 1 - i`, if `nums[j] > pivot`, write it at `result[hi--]`.
3. Return `result`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(n) for the output.
