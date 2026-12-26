# 1054. Distant Barcodes

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy, Sorting, Heap (Priority Queue), Counting · [Problem on LeetCode](https://leetcode.com/problems/distant-barcodes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Reorder a list of barcodes (integers) so that no two neighbours are equal. An answer is guaranteed to exist; return any one.

## Idea

An answer exists only if no value occurs more than `ceil(n / 2)` times, and that is exactly how many even indexes (`0, 2, 4, ...`) there are. So place the most frequent value on even indexes first; it never wraps. Then keep going with the other values, in order of decreasing frequency, continuing on the even indexes and, once they run out, on the odd ones (`1, 3, 5, ...`).

Why no two equal values end up adjacent: every value is written as one contiguous run along the sequence "evens, then odds". Two copies are neighbours only if a run reaches both an even index `i` and the odd index `i ± 1`, which needs the run to wrap around and cover about half the positions. Only the most frequent value can be that large, and it is placed first so it does not wrap.

This is the same trick as [767. Reorganize String](https://leetcode.com/problems/reorganize-string/), applied to integers. A max-heap that always places the most frequent value different from the last one also works, in O(n log k).

Many orders are valid, so the tests judge the result with the `noAdjacentEqualList` validator (a permutation of the input with no equal neighbours).

## Steps

1. Count each value.
2. Sort the distinct values by count, largest first.
3. Walk the values in that order and write each copy at `pos`, then `pos += 2`; when `pos` passes the end, set `pos = 1`.

## Complexity

- **Time:** O(n + k log k), where k is the number of distinct values.
- **Space:** O(n) for the result and the counts.
