# 3894. Traffic Signal Color

**Difficulty:** Easy · **Tags:** Math, String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/traffic-signal-color/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Map a remaining-time value to a light colour by a few fixed rules (exactly 0, exactly 30, or a range above 30 up to 90), and report "Invalid" for any other value.

## Idea

The rules do not overlap, so checking them in order with plain `if` statements is enough.

## Steps

1. `timer == 0` gives "Green".
2. `timer == 30` gives "Orange".
3. `30 < timer <= 90` gives "Red".
4. Anything else gives "Invalid".

## Complexity

- **Time:** O(1).
- **Space:** O(1).
