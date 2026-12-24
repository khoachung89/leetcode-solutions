# 850. Rectangle Area II

**Difficulty:** Hard · **Tags:** Array, Segment Tree, Sweep Line, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/rectangle-area-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Several axis-aligned rectangles (up to 200, coordinates up to 10⁹) may overlap. Return the area of their union, i.e. every covered point counted once, modulo 10⁹ + 7.

## Idea

Sweep a vertical line from left to right. Between two consecutive x-coordinates where some rectangle starts or ends, the set of rectangles crossing the line does not change, so the covered region there is a strip of width `dx` whose height is the total covered length on the line. Union area = sum of `covered length × dx` over these strips.

To keep the covered length cheap to recompute, compress the y-coordinates: the distinct y-values cut the line into at most 2n - 1 elementary segments, and for each one we keep how many open rectangles cover it. A rectangle opening (at its left edge) adds 1 on its segments, closing (at its right edge) subtracts 1; the covered length is the total length of segments with a positive count.

Overflow: the covered length and `dx` can each reach 10⁹, so their product can reach 10¹⁸. That fits in a 64-bit integer (C#) but not exactly in a JavaScript double, so JS/TS multiply with `BigInt`. Reduce modulo 10⁹ + 7 after every addition.

## Steps

1. Collect and sort the distinct y-values; map each to its index.
2. Make an event `(x1, +1, y1, y2)` and `(x2, -1, y1, y2)` per rectangle; sort by x.
3. Walk the events. Before applying one at `x`, add `covered × (x - prevX)` to the answer (mod 10⁹ + 7) and set `prevX = x`.
4. Apply the event: add its delta to `cover[i]` for the segments between `y1` and `y2`; recompute `covered`.
5. Return the answer.

## Complexity

- **Time:** O(n²): 2n events, each updating and re-summing O(n) segments (a segment tree would make it O(n log n)).
- **Space:** O(n).
