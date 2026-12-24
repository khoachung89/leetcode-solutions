# 3235. Check if the Rectangle Corner Is Reachable

**Difficulty:** Hard · **Tags:** Array, Math, Depth-First Search, Breadth-First Search, Union-Find, Geometry · [Problem on LeetCode](https://leetcode.com/problems/check-if-the-rectangle-corner-is-reachable/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether you can walk from the bottom-left corner `(0, 0)` to the top-right corner of an axis-aligned rectangle while staying strictly inside it (only the two corners may touch its border) and never touching or entering any of the given circles.

## Idea

Think of the circles as walls. The walk is impossible exactly when a chain of overlapping circles connects the top or left side of the rectangle to the bottom or right side, or when a circle swallows one of the two corners. So the question becomes a connectivity question on the circles, which a DFS or union-find answers.

Two details make the geometry exact with integers only:
- A circle "touches" the top/left side if it crosses the top edge between `x = 0` and `xCorner`, crosses the left edge between `y = 0` and `yCorner`, or, sitting above the rectangle, covers the corner `(0, yCorner)`. The bottom/right side is symmetric.
- Two overlapping circles only block the walk if their overlap reaches inside the rectangle. Circles centred far outside can meet in a spot that the walk never sees. The point on the segment between the centres that divides it in the ratio `r1 : r2` lies in the overlap, and checking that it is inside the rectangle (`x1*r2 + x2*r1 < (r1+r2)*xCorner`, same for y) is enough.

## Steps

1. Return false at once if some circle covers `(0, 0)` or `(xCorner, yCorner)`.
2. For every circle touching the top or left side that is not visited yet, start a DFS.
3. In the DFS, if the current circle touches the bottom or right side, return false.
4. Otherwise push every unvisited circle that overlaps the current one inside the rectangle.
5. If no search connects the two sides, return true.

All products stay below about 4e18, so they fit in 64-bit integers; JavaScript and TypeScript use BigInt.

## Complexity

- **Time:** O(n^2) for n circles: every pair may be tested once per DFS visit.
- **Space:** O(n) for the visited flags and the stack.
