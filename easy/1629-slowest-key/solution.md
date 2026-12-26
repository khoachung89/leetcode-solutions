# 1629. Slowest Key

**Difficulty:** Easy · **Tags:** Array, String · [Problem on LeetCode](https://leetcode.com/problems/slowest-key/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A sequence of key presses is given as the keys and the times at which each was released; each press starts the moment the previous one ends (the first starts at time 0). Return the key of the longest single press, choosing the alphabetically largest key on a tie.

## Idea

The duration of press `i` is `releaseTimes[i] - releaseTimes[i-1]` (and `releaseTimes[0]` for the first). One pass that keeps the best `(duration, key)` pair is enough; comparing the key as a second criterion handles the tie rule.

## Steps

1. Start with the first key and duration `releaseTimes[0]`.
2. For each later press compute its duration.
3. Replace the best when the duration is larger, or equal with a larger key.
4. Return the best key.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
