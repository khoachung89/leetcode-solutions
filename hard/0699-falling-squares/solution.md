# 699. Falling Squares

**Difficulty:** Hard · **Tags:** Array, Segment Tree, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/falling-squares/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Squares are dropped one after another onto a number line; each is given by its left edge and side length and falls straight down until it rests on the ground or on the top of an earlier square it overlaps (merely touching at an edge does not count). After every drop, report the height of the tallest stack so far.

## Idea

A square covering the unit cells `left .. left + side - 1` lands at the highest point currently over those cells, and afterwards every one of those cells has height `landing + side`. So we need two range operations on a height profile: **range max** and **range assign**. A segment tree with a lazy "assign" tag does both in O(log m).

The coordinates go up to 10^8, so we compress them: only the first and last covered cell of each square matter, because two inclusive cell ranges intersect exactly when their compressed indices do. That leaves at most `2n` points.

A simpler O(n²) solution also passes (compare each new square with every earlier one), but the segment tree is the general tool for "update a range, ask about a range".

## Steps

1. Collect `left` and `left + side - 1` for every square, sort and deduplicate, and map each to an index.
2. Build a segment tree over those indices holding `top` (range max) and `lazy` (pending assignment, 0 for none).
3. For each square with compressed range `[l, r]`: `h = query(l, r) + side`, then `assign(l, r, h)`.
4. Keep `best = max(best, h)` and append it to the answer.

## Complexity

- **Time:** O(n log n) for sorting plus O(log n) per query and assignment.
- **Space:** O(n) for the compressed coordinates and the tree.
