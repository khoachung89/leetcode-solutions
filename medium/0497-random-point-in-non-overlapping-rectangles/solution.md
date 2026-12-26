# 497. Random Point in Non-overlapping Rectangles

**Difficulty:** Medium · **Tags:** Array, Math, Binary Search, Reservoir Sampling, Prefix Sum, Ordered Set, Randomized · [Problem on LeetCode](https://leetcode.com/problems/random-point-in-non-overlapping-rectangles/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Several axis-aligned rectangles that do not overlap are given by their bottom-left and top-right integer corners. Build an object whose `pick()` returns an integer point lying in one of them (edges included), with every such integer point equally likely.

## Idea

Picking a rectangle uniformly and then a point inside it is wrong: a small rectangle would get as many picks as a big one. Each rectangle must be chosen with weight equal to its number of integer points, `(x - a + 1) * (y - b + 1)`. Note the `+ 1`: the weight is a count of lattice points, not the geometric area; a rectangle of width 0 (a segment, or a single point) has area 0 but still holds points.

Think of it as numbered tickets: rectangle 0 owns tickets `0..c0-1`, rectangle 1 the next `c1` tickets, and so on. A prefix sum of the counts gives the boundaries. Draw one ticket `k` uniformly from `0..total-1`, find its rectangle with a binary search (the first prefix value greater than `k`), and turn the ticket's rank inside that rectangle into coordinates: with `w = x - a + 1`, the point is `(a + offset % w, b + offset // w)`. Every integer point corresponds to exactly one ticket, so all points are equally likely, and one random number per call is enough.

The tests check single picks with `{"$inRects": [...]}`, and over tens of thousands of picks that every point is a valid integer point and that each rectangle (or, for big rectangles, each of its four quarters) gets a share proportional to its lattice points. Weighting by area or leaving out the far edge fails these checks.

## Steps

1. Constructor: `prefix[i]` = total integer points in rectangles `0..i`.
2. `pick()`: `k = random integer in 0..prefix[-1] - 1`.
3. Binary search the first `i` with `prefix[i] > k`; `offset = k - prefix[i-1]` (0 when `i == 0`).
4. With `w = x_i - a_i + 1`, return `[a_i + offset % w, b_i + offset // w]`.

## Complexity

- **Time:** O(n) to build, O(log n) per pick, for n rectangles.
- **Space:** O(n) for the prefix sums.
