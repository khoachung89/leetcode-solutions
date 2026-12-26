# 165. Compare Version Numbers

**Difficulty:** Medium · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/compare-version-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two version strings are made of dot-separated numeric parts (revisions). Compare them part by part as integers, ignoring leading zeros and treating missing parts as 0, and return -1, 0 or 1.

## Idea

Splitting on dots and padding the shorter list works, but two pointers do the same without extra lists: each pointer reads the digits of its next revision into an integer and stops at a dot or at the end of its string. A string that has run out simply produces 0, which is exactly the "missing revision" rule, and parsing as a number makes leading zeros disappear on their own. The first pair of revisions that differ decides the answer.

## Steps

1. Put `i` and `j` at the start of each string.
2. While either pointer still has characters:
   - Read digits from `version1` at `i` into `a` until a dot or the end; same for `version2` at `j` into `b`.
   - If `a != b`, return -1 or 1.
   - Move both pointers past the dot.
3. All revisions matched: return 0.

## Complexity

- **Time:** O(n + m), each character is read once.
- **Space:** O(1).
