# 1936. Add Minimum Number of Rungs

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/add-minimum-number-of-rungs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A ladder has rungs at strictly increasing heights and you start on the floor (height 0). You can step up at most `dist` at a time, from the floor or a rung to the next rung. Find the fewest rungs to insert (at any integer heights) so that the top rung becomes reachable.

## Idea

The gaps between consecutive rungs (the first one measured from the floor) are independent: a rung added inside one gap does not help any other gap. A gap of height `g` must be split into pieces of at most `dist`, which needs `ceil(g / dist)` pieces, i.e. `ceil(g / dist) - 1` new rungs. With integers, `ceil(g / dist) - 1 = (g - 1) // dist` for `g >= 1`. Placing each new rung exactly `dist` above the previous one achieves this, so the sum over gaps is optimal.

## Steps

1. Set `prev = 0`, `added = 0`.
2. For each rung height `h`: add `(h - prev - 1) // dist`, then set `prev = h`.
3. Return `added`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
