# 1610. Maximum Number of Visible Points

**Difficulty:** Hard · **Tags:** Array, Math, Geometry, Sliding Window, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-visible-points/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An observer stands at a fixed spot and can turn freely; their field of view is a cone of a given angle (in degrees, edges included). Find the largest number of the given points that can be seen at once. Points on the observer's own spot are always seen, and points do not block each other.

## Idea

Only the direction of each point matters, not its distance. Turn every point into its polar angle around the observer; the question becomes "what is the largest number of angles that fit in an arc of width `angle`?". After sorting the angles, that is a classic sliding window. The one twist is that the circle wraps around (an arc can cover both 179° and -179°), which we handle by appending each angle plus 360 to the sorted list.

## Steps

1. Count the points equal to `location` separately; they are always visible.
2. For every other point, compute `atan2(dy, dx)` in degrees.
3. Sort the angles and append a copy with 360 added to each.
4. Slide a window over this list: move `left` forward while `angles[right] - angles[left] > angle` (with a tiny tolerance for floating-point error), and keep the largest window size.
5. Return that size (never more than the number of real angles) plus the count from step 1.

## Complexity

- **Time:** O(n log n) for sorting; the window pass is linear.
- **Space:** O(n) for the angle list.
