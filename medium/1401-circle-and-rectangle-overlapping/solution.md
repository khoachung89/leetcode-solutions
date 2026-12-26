# 1401. Circle and Rectangle Overlapping

**Difficulty:** Medium · **Tags:** Math, Geometry · [Problem on LeetCode](https://leetcode.com/problems/circle-and-rectangle-overlapping/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a circle (radius and centre) and an axis-aligned rectangle (bottom-left and top-right corners), decide whether the two shapes share at least one point. Touching at a single point counts.

## Idea

The shapes overlap exactly when the rectangle point **nearest to the centre** lies inside or on the circle. Because the rectangle is axis-aligned, that nearest point is found one axis at a time: clamp `xCenter` into `[x1, x2]` and `yCenter` into `[y1, y2]`. If the centre is already inside the rectangle, the clamp leaves it unchanged and the distance is 0.

Comparing squared distances avoids square roots and any floating-point error.

## Steps

1. `nx = min(max(xCenter, x1), x2)`, `ny = min(max(yCenter, y1), y2)`.
2. `dx = nx - xCenter`, `dy = ny - yCenter`.
3. Return `dx² + dy² <= radius²`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
