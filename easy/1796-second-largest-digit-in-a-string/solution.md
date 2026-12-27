# 1796. Second Largest Digit in a String

**Difficulty:** Easy · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/second-largest-digit-in-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string mixes lowercase letters and digits. Return the second largest distinct digit in it, or -1 when fewer than two distinct digits appear.

## Idea

Keep the largest and second largest distinct digits seen so far, both starting at -1. A new digit above the largest pushes the old largest down to second place; a digit strictly between the two becomes the new second. A digit equal to the largest is ignored, which is what makes the two values distinct.

## Steps

1. `first = second = -1`.
2. For each digit `d` in the string:
   - if `d > first`: `second = first`, `first = d`;
   - else if `second < d < first`: `second = d`.
3. Return `second`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
