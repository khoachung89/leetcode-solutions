# 1520. Maximum Number of Non-Overlapping Substrings

**Difficulty:** Hard · **Tags:** Hash Table, String, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-non-overlapping-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Pick as many pairwise disjoint substrings of `s` as possible, where each picked substring must hold every occurrence of each letter it contains. Among the choices with the largest count, return the one with the smallest total length (it is unique); the order of the returned substrings does not matter.

## Idea
A valid substring that contains letter `c` must span at least from the first to the last `c`. Start from `[first[c], last[c]]` and keep widening the right end whenever a letter inside reaches further right. If a letter inside starts before the left end, no valid substring can start at `first[c]`, so drop it. This gives at most 26 candidate intervals, each the smallest valid substring beginning at its letter's first occurrence.

Two candidates are either disjoint or nested (if they overlapped partially, one would contain a letter that also lives outside it). With such a laminar family, choosing greedily by smallest right end, as in classic interval scheduling, gives the maximum count, and because the innermost interval of a nest always ends first, the picks are also the shortest ones.

## Steps
1. Record `first` and `last` index of every letter.
2. For each letter `c`: set `lo = first[c]`, `hi = last[c]`; scan `i` from `lo` to `hi`, failing if `first[s[i]] < lo`, otherwise `hi = max(hi, last[s[i]])`. Keep `[lo, hi]` if it did not fail.
3. Sort the intervals by `hi`. Walk them, taking an interval when its `lo` is after the end of the last taken one.
4. Return the taken substrings.

## Complexity
- **Time:** O(26 · n): each of the at most 26 letters scans part of the string once; sorting 26 intervals is constant.
- **Space:** O(1) besides the output (26 first/last positions and at most 26 intervals).
