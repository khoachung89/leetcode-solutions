# 2593. Find Score of an Array After Marking All Elements

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sorting, Heap (Priority Queue), Simulation · [Problem on LeetCode](https://leetcode.com/problems/find-score-of-an-array-after-marking-all-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly take the smallest element that is not yet marked (the leftmost one on ties), add it to a score, and mark it together with its two neighbours. When everything is marked, return the score.

## Idea

The order in which elements are considered never changes: it is simply the order by `(value, index)`. Marking only removes candidates, it never reorders them. So sort the indices once by that key and walk through them; an index that is already marked is skipped, an unmarked one is taken and marks its neighbours. A heap would work as well but the single sort is simpler. The score can exceed 32 bits, so accumulate it in a 64-bit integer.

## Steps

1. Build the list of indices sorted by `(nums[i], i)`.
2. Keep a boolean array `marked` of size `n + 1` (the extra slot avoids a bounds check on the right).
3. For each index `i` in that order: skip it if marked; otherwise add `nums[i]` and mark `i - 1`, `i`, `i + 1`.
4. Return the score.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n).
