# 3439. Reschedule Meetings for Maximum Free Time I

**Difficulty:** Medium · **Tags:** Array, Greedy, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/reschedule-meetings-for-maximum-free-time-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Non-overlapping meetings sit inside `[0, eventTime]`. We may slide at most `k` of them (same length, same order, still no overlap) and want the longest stretch with no meeting.

## Idea

Describe the timeline by its `n + 1` free gaps: before the first meeting, between each pair, after the last. Sliding a meeting to one side merges its two neighbouring gaps. Moving `k` consecutive meetings out of the way (pushing them against the meetings around them) merges `k + 1` consecutive gaps into one, and no rearrangement of `k` meetings can do better, because a free stretch can only swallow gaps whose separating meetings were all moved. So the answer is the largest sum of `min(k + 1, n + 1)` consecutive gaps: a fixed-size sliding window.

## Steps

1. Build `gaps[0..n]` from the start and end times.
2. Window size `w = min(k + 1, n + 1)`.
3. Slide the window over `gaps` and keep the largest sum.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the gaps (could be O(1) by computing them on the fly).
