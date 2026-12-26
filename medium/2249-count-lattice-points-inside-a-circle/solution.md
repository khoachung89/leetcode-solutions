# 2249. Count Lattice Points Inside a Circle

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Geometry, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/count-lattice-points-inside-a-circle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Several circles are given by integer centre and radius. Count the points with integer coordinates that lie inside or on at least one circle, each point counted once.

## Idea

The coordinates are tiny (centres and radii are at most a few hundred), so the whole region the circles can touch is a small box. Walk every integer point of the bounding box of all circles and ask whether it is in any circle. Visiting each point once means no duplicate counting, so no set is needed. The membership test stays in integers: `(px - x)^2 + (py - y)^2 <= r^2`, with no square roots. Stopping at the first circle that contains the point saves time.

## Steps

1. Compute the bounding box: smallest and largest `x - r`, `x + r`, `y - r`, `y + r`.
2. For every integer point in the box, test the circles one by one; on the first hit, count the point and move on.
3. Return the count.

## Complexity

- **Time:** O(W * H * c), where W and H are the box sides (at most about 200 each on LeetCode) and c the number of circles.
- **Space:** O(1).
