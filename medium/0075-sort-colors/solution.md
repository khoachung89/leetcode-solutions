# 75. Sort Colors

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Sorting, Quicksort, Bubble Sort · [Problem on LeetCode](https://leetcode.com/problems/sort-colors/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array contains only the values 0, 1 and 2 (three colours). Reorder it in place so that all 0s come first, then all 1s, then all 2s, without calling a library sort.

## Idea

Counting the three values and rewriting the array works, but needs two passes. With only three distinct keys we can do a single-pass **three-way partition** (Dijkstra's "Dutch national flag"). Keep three pointers that split the array into four zones:

```
[ 0 0 0 | 1 1 1 | ? ? ? ? | 2 2 2 ]
          low     mid    high
```

- `nums[0..low)` holds 0s, `nums[low..mid)` holds 1s,
- `nums[mid..high]` is not yet examined, `nums(high..end]` holds 2s.

Look at `nums[mid]` and move it to the right zone with one swap. The unknown zone shrinks by one each step.

## Steps

1. `low = mid = 0`, `high = n - 1`.
2. While `mid <= high`:
   - `nums[mid] == 0`: swap it with `nums[low]`, then advance both `low` and `mid` (the value swapped back is a 1 or the same 0, already examined).
   - `nums[mid] == 1`: it is already in place; advance `mid`.
   - `nums[mid] == 2`: swap it with `nums[high]` and decrease `high`. Do **not** advance `mid`, because the value that came from `high` has not been examined yet.

## Complexity

- **Time:** O(n), each step shrinks the unknown zone by one.
- **Space:** O(1).
