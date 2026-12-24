# 1326. Minimum Number of Taps to Open to Water a Garden

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A garden is the segment `[0, n]`, with a tap at every integer point `i` that waters `[i - ranges[i], i + ranges[i]]`. Find the fewest taps whose intervals together cover the whole segment, or `-1` if even all taps leave a gap.

## Idea

This is "cover a segment with the fewest intervals". Clip each interval to `[0, n]` and, for each left end, keep only the furthest right end: `reach[l]`. Now the problem is the same as Jump Game II: from the watered prefix `[0, end]`, the next tap to open is the one that starts inside the prefix and reaches furthest. Greedy is optimal because any tap that starts inside the prefix and reaches less far can be swapped for the furthest one without losing coverage.

## Steps

1. Build `reach` of size `n + 1`: for tap `i`, `left = max(0, i - r)`, `right = min(n, i + r)`, `reach[left] = max(reach[left], right)`.
2. Walk `i` from 0 to `n - 1`, keeping `far` = the furthest right end among intervals starting at or before `i`.
3. When `i` reaches `end` (the covered prefix is used up): if `far <= i`, the stretch `[i, i + 1]` cannot be watered, return `-1`; otherwise open one more tap and set `end = far`.
4. Return the number of taps.

## Complexity

- **Time:** O(n), one pass to build `reach` and one greedy pass.
- **Space:** O(n) for `reach`.
