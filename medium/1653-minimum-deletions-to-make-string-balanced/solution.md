# 1653. Minimum Deletions to Make String Balanced

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Stack · [Problem on LeetCode](https://leetcode.com/problems/minimum-deletions-to-make-string-balanced/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A string holds only `a` and `b`. Delete the fewest characters so that no `b` stands before an `a`, that is, the string becomes some `a`'s followed by some `b`'s.

## Idea
Scan left to right and keep `best`, the fewest deletions that make the prefix read so far balanced, plus `bSeen`, the number of `b`'s in that prefix. A `b` never breaks a balanced prefix (it can go at the end), so `best` stays. An `a` arriving after some `b`'s leaves two choices:
- delete this `a`: cost `best + 1`;
- keep it, which forces every earlier `b` to go: cost `bSeen`.

Take the smaller one.

## Steps
1. `bSeen = 0`, `best = 0`.
2. For each character: on `b`, increment `bSeen`; on `a`, set `best = min(best + 1, bSeen)`.
3. Return `best`.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
