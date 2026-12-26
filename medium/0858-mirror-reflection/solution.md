# 858. Mirror Reflection

**Difficulty:** Medium · **Tags:** Math, Geometry, Number Theory, Least Common Multiple, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/mirror-reflection/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A laser starts in the south-west corner of a square mirrored room of side `p` and first hits the east wall at height `q`. Receptors sit in the other three corners (0 south-east, 1 north-east, 2 north-west). Return which receptor the beam reaches first.

## Idea

Instead of bouncing the beam, mirror the room: every reflection continues the straight line into a reflected copy of the room. The beam climbs `q` for every width `p` it crosses, so it first lands exactly on a corner of the room grid after climbing `L = lcm(p, q)`. At that moment it has crossed `L / q = p / g` room widths and `L / p = q / g` room heights, with `g = gcd(p, q)`.

Both counts cannot be even (we divided by the gcd), and their parities decide the corner:

- even widths: the beam is back on the west side, which only holds receptor 2 (heights must then be odd, so it is the top corner);
- odd widths and odd heights: north-east, receptor 1;
- odd widths and even heights: south-east, receptor 0.

## Steps

1. Compute `g = gcd(p, q)`.
2. `widths = p / g`, `heights = q / g`.
3. If `widths` is even return 2; else return 1 if `heights` is odd, otherwise 0.

## Complexity

- **Time:** O(log min(p, q)) for the gcd.
- **Space:** O(1).
