# 744. Find Smallest Letter Greater Than Target

**Difficulty:** Easy · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/find-smallest-letter-greater-than-target/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a sorted list of lowercase letters, find the first letter that comes strictly after a given letter; if no letter does, wrap around and return the first one.

## Idea

This is an "upper bound" search: the first index whose letter is greater than the target. Binary search over the half-open range `[0, len]` finds it; if it lands on `len`, no letter is greater and the answer wraps to index 0, which `index % len` handles in one expression.

## Steps

1. Set `lo = 0`, `hi = len(letters)`.
2. While `lo < hi`: look at `mid`. If `letters[mid] <= target`, the answer is to the right (`lo = mid + 1`); otherwise `hi = mid`.
3. Return `letters[lo % len(letters)]`.

## Complexity

- **Time:** O(log n).
- **Space:** O(1).
