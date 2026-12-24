# 1095. Find in Mountain Array

**Difficulty:** Hard · **Tags:** Array, Binary Search, Interactive, Ternary Search · [Problem on LeetCode](https://leetcode.com/problems/find-in-mountain-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A hidden "mountain" array strictly rises to a single peak and then strictly falls. We can only read it through an API, `get(index)` and `length()`, and may call `get` at most 100 times. Return the smallest index holding `target`, or `-1` if it is absent.

## Idea

With up to 10,000 elements and 100 reads, any scan is out; the budget allows only a few binary searches (each costs about log2(10^4) ≈ 14 reads). The array is not sorted, but it is made of two sorted halves, so split the problem in three:

1. **Find the peak.** Comparing `get(mid)` with `get(mid + 1)` tells whether `mid` is on the rising slope (go right) or not (the peak is at `mid` or to its left). This is [852. Peak Index in a Mountain Array](https://leetcode.com/problems/peak-index-in-a-mountain-array/), at 2 reads per step.
2. **Search the rising part `[0, peak]`**, an ascending sorted range, with an ordinary binary search.
3. **If not found, search the falling part `[peak + 1, n - 1]`**, a descending range, with the comparisons flipped.

The order of steps 2 and 3 matters: the target can appear once on each slope, and the rising side always has the smaller index, so a hit there is final.

Total reads: about 2 · 14 + 14 + 14 ≈ 56, well within 100. The harness counts `get` calls and fails a case at the 101st call, so a linear scan fails.

How each language gets the API follows LeetCode: an object passed as the second argument, with `get`/`length` in Python, JavaScript and TypeScript (`import { MountainArray } from "../../tools/ts/structures"` for the type), and `Get`/`Length` in C#.

## Steps

1. `n = length()`. Binary search `lo < hi`: if `get(mid) < get(mid + 1)` then `lo = mid + 1` else `hi = mid`; the peak is `lo`.
2. Binary search `[0, peak]` for `target` in ascending order; return the index if found.
3. Binary search `[peak + 1, n - 1]` in descending order; return the index or `-1`.

## Complexity

- **Time:** O(log n) calls to `get` (about 3 log2 n + log2 n).
- **Space:** O(1).
