# 2730. Find the Longest Semi-Repetitive Substring

**Difficulty:** Medium · **Tags:** String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/find-the-longest-semi-repetitive-substring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A digit string counts as semi-repetitive when it has at most one spot where two neighbouring characters are the same. Return the length of the longest substring of `s` with that property.

## Idea

Validity only depends on how many "equal neighbour" spots a window contains, and shrinking a window never adds such a spot. So a sliding window works: grow it to the right, count the equal pairs it contains, and while there are two or more, move the left edge forward, dropping the pair `(left, left + 1)` from the count when it was one.

## Steps

1. Start with `left = 0`, `pairs = 0`, `best = 1`.
2. For each `right` from 1: if `s[right] == s[right - 1]`, increase `pairs`.
3. While `pairs > 1`: if `s[left] == s[left + 1]`, decrease `pairs`; then advance `left`.
4. Update `best` with `right - left + 1`.

## Complexity

- **Time:** O(n), each edge moves forward at most n times.
- **Space:** O(1).
