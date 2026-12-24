# 3605. Minimum Stability Factor of Array

**Difficulty:** Hard · **Tags:** Array, Math, Binary Search, Greedy, Segment Tree, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/minimum-stability-factor-of-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Call a subarray stable when the GCD of its elements is at least 2. The stability factor of the array is the length of its longest stable subarray. You may overwrite up to `maxC` elements with any integers; return the smallest stability factor you can reach.

## Idea

- **Binary search on the answer.** If the factor can be brought down to `L`, it can be brought down to any larger value too, so test "can every stable subarray be made shorter than `L + 1`?" and binary search `L` in `[0, n]`.
- **Only windows of exactly `L + 1` matter.** A sub-window's GCD is a multiple of the whole range's GCD, so any longer stable subarray contains a stable window of length `L + 1`. Breaking all of those is enough.
- **Greedy stabbing.** Overwriting an element with `1` breaks every window that contains it, and nothing better is possible. Each stable window needs at least one overwritten element inside it. Sweep the windows left to right; whenever a stable window has no overwritten element yet, overwrite its **last** element, which also covers as many later windows as possible. This is the classic minimum-points-to-stab-intervals greedy, so the count is the minimum.
- **GCD of a fixed-length window in O(1).** GCD is idempotent (`gcd(x, x) = x`), so a sparse table answers any range with two overlapping power-of-two blocks.

## Steps

1. Build the GCD sparse table.
2. `need(len)`: sweep windows of length `len`; when `l > last` and the window GCD is at least 2, count one change and set `last = r`.
3. Binary search the smallest `L` with `need(L + 1) <= maxC` (`L = n` always works).

## Complexity

- **Time:** O(n log n · log V): the table, plus O(n) GCD calls per binary-search step.
- **Space:** O(n log n) for the sparse table.
