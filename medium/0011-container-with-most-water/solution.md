# 11. Container With Most Water

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Greedy · [Problem on LeetCode](https://leetcode.com/problems/container-with-most-water/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Vertical walls of given heights stand at positions 0, 1, 2, ... Pick two walls so that, together with the ground, they hold the most water, and return that amount (width between them times the height of the shorter wall).

## Idea

Start with the widest container: the first and last walls. Any other pair is narrower, so it can only win by being taller. Now look at the shorter of the two current walls. Every container that keeps this short wall and moves the other one inward is narrower and still capped by the same short wall, so none of them can beat what we just measured. That means the short wall can be discarded for good: move its pointer inward. Repeating this checks every pair that could be the best while doing only n − 1 steps.

## Steps

1. `left = 0`, `right = n - 1`, `best = 0`.
2. While `left < right`:
   - `best = max(best, (right - left) * min(height[left], height[right]))`.
   - If `height[left] < height[right]`, move `left` right; otherwise move `right` left.
3. Return `best`.

When the two heights are equal, moving either side is safe: both walls cap every remaining container that uses them at the same height and a smaller width.

## Complexity

- **Time:** O(n), each step moves one pointer.
- **Space:** O(1).
