# 3680. Generate Schedule

**Difficulty:** Medium · **Tags:** Array, Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/generate-schedule/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`n` teams must each meet every other team twice, once at home and once away, with one match per day and no team playing on two days in a row. Return any such list of `[home, away]` matches, or an empty list if it cannot be done.

## Idea

**When is it impossible?** Two matches on neighbouring days must involve four different teams. With `n <= 3` that is impossible at once. With `n = 4` the next day's match is forced to be the two teams that just rested, and the day after that is forced back to the first pair, so only two pairings would ever be played. From `n = 5` on, the construction below works.

**Construction by circular gap.** Seat the teams on a circle and call `d = (away - home) mod n` the gap of a match. Every ordered pair has exactly one gap in `1 .. n-1`, so it is enough to schedule each gap's `n` matches `(i, i + d)`.

- For `d` from 2 to `n - 2`, list `(0, d), (1, 1 + d), ..., (n-1, n-1+d)`. Two consecutive matches `(i, i+d)` and `(i+1, i+1+d)` could only share a team if `d = 1` or `d = n - 1`, so these blocks are safe, and the jump from the last match of one gap (`(n-1, d-1)`) to the first of the next (`(0, d+1)`) is safe too.
- Gaps 1 and `n - 1` are the neighbouring pairs `{e, e+1}` of the circle, once in each direction. Two such pairs clash only when they are next to each other on the circle, so we order the `e` values with steps of 2. For odd `n`, `0, 2, 4, ...` (mod `n`) visits every `e` with consecutive values 2 apart; we go around once for `(e, e+1)` and once more for `(e+1, e)`. For even `n` the evens and the odds are separate cycles, so we play evens then odds, then the evens and odds again each rotated by one step, which keeps every junction at distance at least 2.

The repo's test checks the result with a validator that replays the schedule (every ordered pair exactly once, no team on consecutive days), and the construction was verified for every `n` from 5 to 50.

## Steps

1. If `n < 5`, return `[]`.
2. For `d = 2 .. n-2` and `i = 0 .. n-1`, append `[i, (i + d) mod n]`.
3. Build the order of `e`: odd `n`: `2k mod n` for `k = 0..n-1`, used twice; even `n`: evens + odds, then evens and odds each rotated by one.
4. Append `[e, e+1]` for the first order and `[e+1, e]` for the second (mod `n`).

## Complexity

- **Time:** O(n²), one step per match.
- **Space:** O(n²) for the output.
