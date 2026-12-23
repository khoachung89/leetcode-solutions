# 149. Max Points on a Line

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, Geometry, Euclidean Algorithm, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/max-points-on-a-line/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given distinct points with integer coordinates in the plane, return the largest number of them that lie on one straight line.

## Idea

Fix one point `A` as an anchor. Every line through `A` is determined by its direction, so the points sharing a line with `A` are exactly those with the same direction from `A`. Group the other points by direction in a hash map; the biggest group plus `A` is the best line through `A`. Trying every anchor covers every line.

The direction must be an exact, hashable key. Floating-point slopes can collide or differ by rounding, so use the integer vector `(dx, dy)` divided by `gcd(|dx|, |dy|)`, with a fixed sign (make `dx > 0`, or `dy > 0` when `dx = 0`) so that opposite vectors on the same line map to the same key. Vertical and horizontal lines need no special case.

## Steps

1. With at most two points, return their count.
2. For each anchor `i`, build a map from reduced direction to count over all `j > i` (pairs with `j < i` were already seen from `j`'s side).
3. Track the maximum `count + 1`.
4. Return the maximum.

## Complexity

- **Time:** O(n² · log C), where the log factor is the gcd on coordinates of size C.
- **Space:** O(n) for the map of one anchor.
