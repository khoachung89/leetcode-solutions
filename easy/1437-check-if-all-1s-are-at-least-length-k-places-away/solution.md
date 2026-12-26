# 1437. Check If All 1's Are at Least Length K Places Away

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/check-if-all-1s-are-at-least-length-k-places-away/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a 0/1 array, decide whether every two 1s have at least `k` zeros between them.

## Idea

Only neighbouring 1s matter: if each consecutive pair is far enough apart, any farther pair is too. So scan once, remember where the previous 1 was, and when a new 1 appears at `i` check that the gap `i - last - 1` is at least `k`.

## Steps

1. `last = none`.
2. For each index `i` holding a 1: if `last` exists and `i - last - 1 < k`, return false; then `last = i`.
3. Return true.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
