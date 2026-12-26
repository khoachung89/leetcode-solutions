# 1344. Angle Between Hands of a Clock

**Difficulty:** Medium · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/angle-between-hands-of-a-clock/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an hour and a minute, return the smaller angle in degrees between the hour hand and the minute hand of an analog clock.

## Idea

Measure both hands from 12 o'clock. The minute hand moves 360 degrees in 60 minutes, so 6 degrees per minute. The hour hand moves 30 degrees per hour, and it also creeps forward while the minutes pass: 30 degrees per 60 minutes, so 0.5 degrees per minute. The two hands split the circle into two arcs, `diff` and `360 - diff`; the answer is the smaller one.

## Steps

1. `minuteAngle = 6 * minutes`.
2. `hourAngle = 30 * (hour mod 12) + 0.5 * minutes` (12 o'clock is 0 degrees).
3. `diff = |hourAngle - minuteAngle|`.
4. Return `min(diff, 360 - diff)`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
