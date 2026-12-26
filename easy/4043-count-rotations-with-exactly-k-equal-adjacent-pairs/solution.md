# 4043. Count Rotations With Exactly K Equal Adjacent Pairs

**Difficulty:** Easy · **Tags:** String, Sliding Window, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/count-rotations-with-exactly-k-equal-adjacent-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Among all `n` rotations of a string, count those with exactly `k` positions where a character equals the next one.

## Idea
Look at the string as a circle: it has `total` equal neighbouring pairs, counting the pair (last, first). A rotation starting at index `r` is the circle cut between `r - 1` and `r`, so its score is `total` minus 1 if that cut pair was equal.

## Steps
1. `same[i]` = 1 if `s[i] == s[(i + 1) % n]`; `total = sum(same)`.
2. Count `r` with `total - same[r - 1] == k` (indexes mod `n`).

## Complexity
- **Time:** O(n).
- **Space:** O(n).
