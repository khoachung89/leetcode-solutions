# 495. Teemo Attacking

**Difficulty:** Easy · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/teemo-attacking/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each attack at time `t` (times sorted ascending) poisons the target for the interval `[t, t + duration - 1]`; a new attack restarts the timer. Return the total number of seconds the target is poisoned.

## Idea

Look at each attack together with the next one. The poison from attack `i` lasts the full `duration` unless attack `i + 1` comes sooner, in which case only the gap `t[i+1] - t[i]` is new time. The last attack always counts fully. Summing `min(duration, gap)` avoids double-counting overlaps.

## Steps

1. If there are no attacks, return 0.
2. For every consecutive pair, add `min(duration, t[i+1] - t[i])`.
3. Add `duration` for the last attack and return.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
