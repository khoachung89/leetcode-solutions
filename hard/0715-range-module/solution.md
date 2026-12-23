# 715. Range Module

**Difficulty:** Hard · **Tags:** Design, Segment Tree, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/range-module/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a structure that tracks a set of real numbers through half-open ranges: `addRange(l, r)` starts tracking `[l, r)`, `removeRange(l, r)` stops tracking it, and `queryRange(l, r)` says whether every number in `[l, r)` is currently tracked.

## Idea

Store the tracked set in its simplest normal form: a sorted list of disjoint intervals that do not even touch (touching ones are merged). Then all three operations reduce to finding a contiguous block of intervals with binary search.

- **Add `[l, r)`:** the intervals that overlap or touch it are exactly those with `end >= l` and `start <= r`; in the sorted list they form one block `i .. j-1`. Replace the block by a single interval from `min(l, start_i)` to `max(r, end_{j-1})`.
- **Remove `[l, r)`:** the intervals that really overlap it have `end > l` and `start < r`, again a block. Replace it by at most two leftovers: `[start_i, l)` if the first one sticks out on the left, `[r, end_{j-1})` if the last one sticks out on the right.
- **Query `[l, r)`:** because the intervals are merged, `[l, r)` is covered only if a single interval covers it, and the only candidate is the last interval starting at or before `l`.

Because intervals are disjoint and sorted by start, their ends are sorted too, so binary searches on `starts` and on `ends` both work.

## Steps

1. Keep parallel sorted lists `starts` and `ends`.
2. `addRange`: `i` = first index with `end >= l`, `j` = first index with `start > r`; merge block `i .. j-1` with `[l, r)` into one interval.
3. `removeRange`: `i` = first index with `end > l`, `j` = first index with `start >= r`; replace block `i .. j-1` by the left and right leftovers.
4. `queryRange`: `i` = last index with `start <= l`; return `ends[i] >= r`.

## Complexity

- **Time:** O(log n) to search; replacing a block in an array list costs O(n) in the worst case (a balanced ordered map gives O(k log n) for k removed intervals, amortised O(log n)).
- **Space:** O(n) for the intervals.
