# 1124. Longest Well-Performing Interval

**Difficulty:** Medium · **Tags:** Array, Hash Table, Stack, Monotonic Stack, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/longest-well-performing-interval/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each day has a number of hours worked; a day counts as tiring when it is more than 8. Find the length of the longest run of consecutive days in which tiring days strictly outnumber the other days.

## Idea

Turn each day into `+1` (tiring) or `-1` (not tiring). An interval is good exactly when its sum is positive, so with prefix sums `P`, the interval `(j, i]` is good when `P[i] > P[j]`.

For a fixed end `i`:

- if `P[i] > 0`, the whole prefix `[0, i]` is good and is clearly the longest choice;
- otherwise we want the earliest `j` with `P[j] < P[i]`. Prefix sums start at 0 and change by exactly 1 per step, so before any value `P[i] - 2` can appear, `P[i] - 1` must already have appeared (walking down from 0 passes through every value). So the earliest prefix below `P[i]` is the first occurrence of `P[i] - 1`.

Store the first index of each prefix value in a map and answer each `i` in O(1).

## Steps

1. Walk the days keeping `score` (the running +1/-1 sum) and `first`, the first index of each score.
2. If `score > 0`, the answer is at least `i + 1`.
3. Else, if `score - 1` was seen at index `j`, the answer is at least `i - j`.
4. Record `first[score] = i` if this score is new.

## Complexity

- **Time:** O(n), one pass with O(1) map operations.
- **Space:** O(n) for the map (at most n distinct scores).
