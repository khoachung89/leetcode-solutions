# 3407. Substring Matching Pattern

**Difficulty:** Easy · **Tags:** String, String Matching · [Problem on LeetCode](https://leetcode.com/problems/substring-matching-pattern/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The pattern contains exactly one `*`, which may stand for any string, including an empty one. Decide whether some replacement turns the pattern into a substring of `s`.

## Idea

Split the pattern at the star into `left` and `right`. We need `left` to occur somewhere in `s` and `right` to occur at or after the point where that occurrence of `left` ends (the star covers whatever lies in between). Taking the **earliest** occurrence of `left` is always best: it ends earliest, leaving the largest suffix in which to look for `right`. So two `find` calls settle it.

## Steps

1. Split `p` into `left` and `right` around `*`.
2. `i = s.find(left)`; if it is -1, return false.
3. Return whether `right` occurs in `s` starting from index `i + len(left)`.

## Complexity

- **Time:** O(|s| · |p|) with the built-in search (both are tiny here).
- **Space:** O(|p|) for the two parts.
