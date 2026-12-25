# 3143. Maximum Points Inside the Square

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-points-inside-the-square/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each point carries a letter tag. Grow an axis-aligned square centred at the origin (its border counts as inside) as large as possible while no two points inside share a tag, and return how many points it contains.

## Idea

A point `(x, y)` lies in the square of half-side `r` exactly when `max(|x|, |y|) <= r`, so each point reduces to one number, its distance `d`. Growing the square adds points in order of `d`. The square breaks as soon as it reaches the **second** point of any tag, so the largest legal square stops just before `limit`, the smallest second-nearest distance over all tags. Every tag whose nearest point has `d < limit` contributes exactly one point.

No sorting is needed: for each tag keep only its nearest distance, and whenever a point is not the new nearest for its tag (or pushes the old nearest down to second place) it is a candidate for `limit`.

## Steps

1. Keep `first[c]` (nearest distance of tag `c`, initially infinity) and `limit = infinity`.
2. For each point with distance `d` and tag `c`:
   - if `d < first[c]`, set `limit = min(limit, first[c])` and `first[c] = d`;
   - otherwise set `limit = min(limit, d)`.
3. Return the number of tags with `first[c] < limit`.

## Complexity

- **Time:** O(n).
- **Space:** O(1), 26 slots.
