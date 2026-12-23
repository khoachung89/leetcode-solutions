# 352. Data Stream as Disjoint Intervals

**Difficulty:** Hard · **Tags:** Hash Table, Binary Search, Union-Find, Design, Data Stream, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/data-stream-as-disjoint-intervals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a class `SummaryRanges` that receives non-negative integers one at a time (`addNum`) and, on request (`getIntervals`), describes all numbers seen so far as a sorted list of disjoint `[start, end]` ranges of consecutive integers.

## Idea

Keep the answer itself up to date: a list of intervals sorted by start, where no two intervals overlap or touch (touching ones would have been merged). A new value `v` can only interact with two intervals: the last one starting at or before `v` (call it `L`) and the first one starting after `v` (call it `R`). Binary search finds `R`'s index; `L` is just before it. Then there are five cases:

- `L` already covers `v`: nothing changes (repeated values are common).
- `L` ends at `v - 1` and `R` starts at `v + 1`: `v` bridges them, so `L` absorbs `R`.
- Only `L` ends at `v - 1`: extend `L` to `v`.
- Only `R` starts at `v + 1`: extend `R` down to `v`.
- Otherwise insert `[v, v]` between them.

`getIntervals` then just copies the list. This suits the follow-up where there are many additions but few distinct intervals: the list stays short. A balanced tree (an ordered map) would make the insert O(log k) too; an array keeps the code identical in all four languages.

## Steps

1. Store intervals in a list sorted by start.
2. `addNum(v)`: binary search `i`, the first interval with `start > v`; let `left = i - 1`.
3. If `left` exists and `end[left] >= v`, return.
4. Check `joinLeft` (`end[left] == v - 1`) and `joinRight` (`start[i] == v + 1`) and apply the matching case above.
5. `getIntervals()`: return a copy of the list.

## Complexity

- **Time:** `addNum` is O(log k) for the search plus O(k) in the worst case for inserting or deleting in the array; `getIntervals` is O(k), where k is the number of intervals.
- **Space:** O(k).
