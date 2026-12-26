# 3678. Smallest Absent Positive Greater Than Average

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/smallest-absent-positive-greater-than-average/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the smallest positive integer that is strictly greater than the mean of the array and does not occur in it.

## Idea

The smallest integer strictly above `sum / n` is `floor(sum / n) + 1` (this also works when the mean is a whole number, because "strictly greater" skips it). It must also be positive, so start from `max(1, floor(sum / n) + 1)` and walk upward until a value is missing from a hash set of the array. At most `n` values can be skipped.

Watch the rounding for a negative mean: use real floor division (`//` in Python, `Math.floor` elsewhere), not truncation toward zero; the `max(1, ...)` makes this harmless here, but it is the right habit.

## Steps

1. Put all values in a set.
2. `x = max(1, floor(sum / n) + 1)`.
3. While `x` is in the set, increment it.
4. Return `x`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the set.
