# 2024. Maximize the Confusion of an Exam

**Difficulty:** Medium · **Tags:** String, Binary Search, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximize-the-confusion-of-an-exam/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string of `'T'` and `'F'` answers may have at most `k` characters flipped. Return the length of the longest run of identical characters that can be produced.

## Idea

A stretch of the string can be turned into one letter exactly when the *rarer* letter in it occurs at most `k` times: flip all of the rarer ones. (Making it all `'T'` costs the number of `'F'`s and the other way round, so the cheaper goal is the minority letter.)

That condition only gets harder as a window grows, so it is monotone, and a sliding window finds the longest valid stretch: extend the right end every step, and move the left end forward while the window needs more than `k` flips. Handling both letters at once with `min(t, f)` avoids running the window twice.

## Steps

1. Keep counts `t` and `f` of the current window `[left, right]`.
2. For every `right`, add `answerKey[right]` to its count.
3. While `min(t, f) > k`, remove `answerKey[left]` from its count and advance `left`.
4. Update the best length with `right - left + 1`.

## Complexity

- **Time:** O(n): each index enters and leaves the window once.
- **Space:** O(1).
