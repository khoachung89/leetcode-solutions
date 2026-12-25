# 3863. Minimum Operations to Sort a String

**Difficulty:** Medium · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-sort-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation sorts any contiguous piece of the string, except the whole string. Return the fewest operations that make the string sorted, or `-1` when it cannot be done.

## Idea

The answer is always small, so this is a case analysis rather than a search.

- **0:** the string is already sorted.
- **Impossible:** with length 2, the only allowed pieces are single characters, which change nothing. (Length 1 is always sorted.)
- **1:** a single operation leaves at least the first or the last character untouched. If it leaves the first one, that character must already be the smallest letter; if it leaves the last one, that one must already be the largest. Conversely, if `s[0]` is the minimum, sorting `s[1:]` finishes; if `s[-1]` is the maximum, sorting `s[:-1]` finishes.
- **2:** if the minimum letter occurs somewhere before the last position, sorting `s[:-1]` moves it to the front, and then sorting `s[1:]` finishes. Symmetrically, if the maximum occurs somewhere after the first position, sort `s[1:]` then `s[:-1]`.
- **3:** what remains is the case where the maximum appears only at index 0 and the minimum only at the last index (like `"cba"`). Any first operation keeps one of them stuck: it either leaves the minimum alone at the end or the maximum alone at the front, so the next string still fails the one-step test. Three operations always work: sort `s[1:]` (the minimum reaches index 1), sort `s[:-1]` (the minimum reaches the front), sort `s[1:]`.

A breadth-first search over all strings up to length 6 on four letters agrees with these cases.

## Steps

1. Sorted → 0. Length 2 → -1.
2. `s[0] == min` or `s[-1] == max` → 1.
3. Minimum in `s[:-1]` or maximum in `s[1:]` → 2.
4. Otherwise → 3.

## Complexity

- **Time:** O(n).
- **Space:** O(1) (O(n) for the slices in the scripting languages).
