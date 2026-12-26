# 1419. Minimum Number of Frogs Croaking

**Difficulty:** Medium · **Tags:** String, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-frogs-croaking/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Several frogs each say the word `croak` letter by letter, possibly at the same time, and their letters are interleaved into one string. Find the fewest frogs that could have produced the string, or `-1` if the string cannot be split into complete, in-order `croak`s.

## Idea

Treat each frog as a small state machine moving through `c -> r -> o -> a -> k`. Keep `waiting[i]`: how many frogs are ready to say letter `i` next. A non-`c` letter must be taken by a frog waiting for exactly that letter; if none is, the string is invalid. A `c` starts a new croak; a frog that has finished `k` can be reused, so the number of frogs needed is simply the **largest number of croaks in progress at the same moment**. At the end every croak must be finished.

## Steps

1. `waiting = [0] * 5`, `active = best = 0`.
2. For each letter with stage `i`:
   - `i == 0` (`c`): `active += 1`, update `best`.
   - Otherwise, if `waiting[i] == 0` return `-1`; else `waiting[i] -= 1`.
   - If `i == 4` (`k`), `active -= 1`; otherwise `waiting[i + 1] += 1`.
3. Return `best` if `active == 0`, else `-1`.

## Complexity

- **Time:** O(n), one constant-time update per letter.
- **Space:** O(1).
