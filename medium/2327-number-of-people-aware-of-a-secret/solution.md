# 2327. Number of People Aware of a Secret

**Difficulty:** Medium · **Tags:** Dynamic Programming, Queue, Simulation · [Problem on LeetCode](https://leetcode.com/problems/number-of-people-aware-of-a-secret/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One person learns a secret on day 1. Each person starts telling one new person per day once `delay` days have passed since they learned it, and forgets it (and stops telling) `forget` days after learning. Count how many people still know it at the end of day `n`, modulo 10^9 + 7.

## Idea

Track only `learned[d]`, the number of people who first hear the secret on day `d`. Everyone who learned on the same day behaves identically. On day `d`, the people who share are exactly those who learned on days `d - forget + 1 .. d - delay`, and each of them creates one new learner. Instead of summing that window every day, keep a running `sharing` count: people who learned `delay` days ago join it, and people who learned `forget` days ago leave it.

## Steps

1. `learned[1] = 1`, `sharing = 0`.
2. For each day `d` from 2 to `n`:
   - add `learned[d - delay]` (they start sharing today), if that day exists;
   - subtract `learned[d - forget]` (they forget today), if that day exists;
   - `learned[d] = sharing` (mod 10^9 + 7).
3. The people still aware on day `n` learned within the last `forget` days: return the sum of `learned[n - forget + 1 .. n]`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for `learned`.
