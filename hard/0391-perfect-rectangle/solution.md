# 391. Perfect Rectangle

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, Geometry, Sweep Line · [Problem on LeetCode](https://leetcode.com/problems/perfect-rectangle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a list of axis-aligned rectangles, decide whether together they tile one larger rectangle exactly: no gaps and no overlaps.

## Idea

Two checks are enough.

1. **Area:** the areas must add up to the area of the bounding box. This alone fails to catch a gap balanced by an overlap.
2. **Corners:** in a perfect tiling, every interior point that is a rectangle corner is shared by 2 or 4 rectangles, so it appears an even number of times. Only the four corners of the bounding box appear exactly once. Toggle each corner in a set (add if absent, remove if present); at the end the set must be exactly the four bounding corners.

If the areas match and the corner set is right, an overlap would have to be offset by a gap of the same area, and that always leaves some corner with odd multiplicity, so the two checks together are sufficient.

## Steps

1. Find the bounding box `minX, minY, maxX, maxY`.
2. For each rectangle add its area and toggle its four corners in a set.
3. Return false if the total area differs from the box area.
4. Return true only if the set holds exactly the four box corners.

## Complexity

- **Time:** O(n) with hash set operations.
- **Space:** O(n) for the corner set.

Use 64-bit integers for areas: coordinates can reach 1e5 in absolute value.
