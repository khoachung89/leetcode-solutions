# 2511. Maximum Enemy Forts That Can Be Captured

**Difficulty:** Easy · **Tags:** Array, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/maximum-enemy-forts-that-can-be-captured/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cells hold `1` (our fort), `-1` (empty) or `0` (enemy fort). An army can march from one of our forts to an empty cell, in either direction, only across enemy forts, capturing all of them. Return the most enemy forts one march can capture.

## Idea

A valid march is a run of zeros with a `1` at one end and a `-1` at the other. Every maximal run of zeros is bounded by its two nearest non-zero neighbours, so it suffices to look at consecutive non-zero cells: if they have opposite signs, the zeros between them can all be captured.

## Steps

1. Walk the array, remembering the index `last` of the previous non-zero cell.
2. At each non-zero cell `i`, if `forts[last] == -forts[i]`, the march between them captures `i - last - 1` forts; keep the maximum.
3. Set `last = i`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
