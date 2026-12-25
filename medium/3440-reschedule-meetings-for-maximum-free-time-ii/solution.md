# 3440. Reschedule Meetings for Maximum Free Time II

**Difficulty:** Medium · **Tags:** Array, Greedy, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/reschedule-meetings-for-maximum-free-time-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same setting as part I, but we may move just one meeting, and it may go anywhere (order no longer matters) as long as it still fits without overlap. Maximise the longest free stretch.

## Idea

Remove meeting `i` (length `d`) from its place: its two neighbouring gaps `gaps[i]` and `gaps[i + 1]` plus the `d` minutes it occupied form one free block of `gaps[i] + gaps[i + 1] + d`. That only works if the meeting can be parked in some *other* gap of length at least `d`. If no other gap fits it, the best we can do is push it to one side, which still joins the two gaps: `gaps[i] + gaps[i + 1]`. To answer "is there another gap of size >= d?" in O(1), precompute prefix maxima and suffix maxima of the gaps and look at the parts strictly left of `gaps[i]` and strictly right of `gaps[i + 1]`.

## Steps

1. Build `gaps[0..n]`.
2. `pre[j] = max(gaps[0..j])`, `suf[j] = max(gaps[j..n])`.
3. For each meeting `i`: `merged = gaps[i] + gaps[i + 1]`; if `pre[i - 1] >= d` or `suf[i + 2] >= d`, the candidate is `merged + d`, otherwise `merged`.
4. Return the best candidate.

## Complexity

- **Time:** O(n).
- **Space:** O(n).
