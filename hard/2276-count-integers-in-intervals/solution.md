# 2276. Count Integers in Intervals

**Difficulty:** Hard · **Tags:** Design, Segment Tree, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/count-integers-in-intervals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a structure that receives closed integer ranges one at a time and, at any moment, reports how many distinct integers are covered by the union of all ranges added so far.

## Idea

Keep the union itself, as a list of disjoint ranges sorted by start, plus a running total of covered integers. Because the ranges are disjoint, their ends are sorted as well, so two binary searches find exactly the stored ranges that overlap a new `[left, right]`: from the first one whose end is at least `left` up to (not including) the first one whose start is greater than `right`. Those ranges are removed (subtracting their sizes from the total) and replaced by one merged range, whose size is added back. `count` simply returns the total.

Every range is inserted once and removed at most once, so the merging work is amortized constant per call; only the shift of the array elements on insert/remove costs more, and that is a fast memory move.

## Steps

1. Keep arrays `starts`, `ends` and an integer `total`.
2. `add(left, right)`:
   1. `i` = first index with `ends[i] >= left`; `j` = first index with `starts[j] > right`.
   2. If `i < j`, widen `left` to `starts[i]` and `right` to `ends[j-1]` (if larger), and subtract the sizes of ranges `i..j-1` from `total`.
   3. Replace ranges `i..j-1` by `[left, right]` and add `right - left + 1` to `total`.
3. `count()` returns `total`.

## Complexity

- **Time:** `add` is O(log n) for the searches plus amortized O(1) merges plus an O(n) array shift (a balanced tree map would make it O(log n)); `count` is O(1).
- **Space:** O(n) for the stored ranges.
