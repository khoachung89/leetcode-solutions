# 1503. Last Moment Before All Ants Fall Out of a Plank

**Difficulty:** Medium · **Tags:** Array, Brainteaser, Simulation · [Problem on LeetCode](https://leetcode.com/problems/last-moment-before-all-ants-fall-out-of-a-plank/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Ants walk at one unit per second on a plank of length `n`, some heading left and some right; when two meet they both reverse. Return the time at which the last ant drops off an end.

## Idea

Ants are indistinguishable for this question. When two meet and both turn around, the picture is the same as if they had walked through each other and kept going. So collisions change nothing about *when* someone leaves: an ant at `p` moving left needs `p` seconds, one moving right needs `n - p`. The answer is the largest of these times.

## Steps

1. Start with `last = 0`.
2. For every left-moving ant at `p`, set `last = max(last, p)`.
3. For every right-moving ant at `p`, set `last = max(last, n - p)`.
4. Return `last`.

## Complexity

- **Time:** O(len(left) + len(right)).
- **Space:** O(1).
