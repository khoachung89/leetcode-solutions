# 4026. Maximum Gap Between Stations

**Difficulty:** Medium · **Tags:** Two Pointers, String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-gap-between-stations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Assign each worker, in order, to a station with the same letter at strictly increasing indices; maximise the largest index jump between consecutive workers.

## Idea
The answer is the best single jump, so consider each pair of consecutive workers `i - 1` and `i` on its own. To make that jump as large as possible, put worker `i - 1` as early as possible and worker `i` as late as possible.

Greedy matching from the left gives, for each worker, the earliest station it can take while workers before it still fit (the leftmost subsequence match). Greedy matching from the right gives the latest station each worker can take while workers after it still fit. Combining the earliest placement of workers `0..i-1` with the latest placement of workers `i..n-1` is a valid assignment, since `earliest[i-1] < latest[i]` holds whenever any assignment exists. So the answer is `max(latest[i] - earliest[i-1])`.

## Steps
1. Scan left to right to fill `earliest` with the leftmost greedy match.
2. Scan right to left to fill `latest` with the rightmost greedy match.
3. Return the maximum of `latest[i] - earliest[i-1]` (0 for one worker).

## Complexity
- **Time:** O(n + m).
- **Space:** O(n).
