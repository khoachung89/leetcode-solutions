# 2446. Determine if Two Events Have Conflict

**Difficulty:** Easy · **Tags:** Array, String · [Problem on LeetCode](https://leetcode.com/problems/determine-if-two-events-have-conflict/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two events happen on the same day, each given by a start and an end time in `HH:MM` form (both ends included). Decide whether they share at least one moment.

## Idea

Zero-padded `HH:MM` strings sort exactly like the times they stand for, so no parsing is needed. Two closed intervals fail to meet only when one ends strictly before the other starts. So they conflict exactly when neither `end1 < start2` nor `end2 < start1` holds. Touching at a single minute counts as a conflict, which the strict comparison handles.

## Steps

1. Return true unless `event1[1] < event2[0]` or `event2[1] < event1[0]` (string comparison; ordinal in C#).

## Complexity

- **Time:** O(1).
- **Space:** O(1).
