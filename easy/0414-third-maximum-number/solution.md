# 414. Third Maximum Number

**Difficulty:** Easy · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/third-maximum-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the third largest distinct value of an integer array, or the largest value if there are fewer than three distinct values.

## Idea

Keep three slots for the largest, second and third largest distinct values seen so far, and update them in one pass like inserting into a sorted list of length 3. Two details matter: skip a value equal to one already in a slot (we want distinct values), and use "empty" (null) rather than a sentinel like the minimum integer, since the minimum integer can itself be a valid third maximum.

## Steps

1. Start with `first`, `second`, `third` all empty.
2. For each `x`: skip it if it equals a filled slot.
3. If `x` beats `first` (or `first` is empty), shift everything down and put `x` first; else if it beats `second`, shift `second` to `third` and put `x` second; else if it beats `third`, replace `third`.
4. Return `third` if it is filled, else `first`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
