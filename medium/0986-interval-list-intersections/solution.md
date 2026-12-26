# 986. Interval List Intersections

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Sweep Line · [Problem on LeetCode](https://leetcode.com/problems/interval-list-intersections/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two lists of closed intervals are each sorted and pairwise disjoint. Return every non-empty overlap between an interval of the first list and an interval of the second, in order.

## Idea

Two closed intervals `[a1, a2]` and `[b1, b2]` overlap on `[max(a1, b1), min(a2, b2)]` whenever that start is not after that end. Comparing all pairs would be O(n·m), but both lists are sorted, so a merge-style walk works: look at the current interval of each list, record their overlap if any, then drop the one that **ends first**. That interval cannot overlap anything further along in the other list, because those later intervals start after the current one of that list ends, which is already at or beyond our end. The other interval may still reach into the next interval of the first list, so it stays.

## Steps

1. `i = j = 0`, empty result.
2. While both pointers are in range: compute `lo = max(starts)`, `hi = min(ends)`; if `lo <= hi` append `[lo, hi]`.
3. Advance `i` if `firstList[i]` ends before `secondList[j]`, else advance `j`.
4. Return the result.

## Complexity

- **Time:** O(n + m).
- **Space:** O(1) besides the output.
