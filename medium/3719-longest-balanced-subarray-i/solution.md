# 3719. Longest Balanced Subarray I

**Difficulty:** Medium · **Tags:** Array, Hash Table, Divide and Conquer, Segment Tree, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/longest-balanced-subarray-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A subarray is balanced when it contains as many **distinct** even values as distinct odd values. Return the length of the longest balanced subarray (0 if none). The array has at most about 1500 elements.

## Idea

The word "distinct" breaks the usual prefix-sum trick (a repeated value must not count twice), but the small size allows O(n²). Fix the start `i` and extend the end `j`, keeping a set of the values already in the window and one number `diff` = (distinct evens) − (distinct odds). A value changes `diff` only the first time it appears in the window. Whenever `diff == 0` the window is balanced.

(The follow-up problem with a much larger array needs a segment tree over the start positions; here the plain double loop is enough.)

## Steps

1. For every start `i`, empty the set and set `diff = 0`.
2. For every end `j >= i`, if `nums[j]` is new to the set, add it and change `diff` by `+1` (even) or `-1` (odd).
3. If `diff == 0`, update the answer with `j - i + 1`.

## Complexity

- **Time:** O(n²) average (hash set operations).
- **Space:** O(n)
