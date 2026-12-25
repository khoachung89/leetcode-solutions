# 3998. Transform Binary String Using Subsequence Sort

**Difficulty:** Medium · **Tags:** Array, Two Pointers, String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/transform-binary-string-using-subsequence-sort/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A binary string `s` may be changed by picking any subsequence and sorting it. For each pattern of `0`, `1` and `?` (a `?` may become either bit), decide whether some filling of the pattern can be reached from `s`.

## Idea
Sorting a subsequence of bits moves some 1s to the right past 0s, and any single swap of a `1` with a later `0` is such a sort. So the reachable strings are exactly those with the same number of 1s where 1s have only moved right: matching the 1s of `s` and `t` in order, each 1 of `t` is at or after its partner in `s`. Equivalently, for every prefix length, `t` has at most as many 1s as `s`.

With wildcards, the count fixes how many `?` must become 1. To satisfy all prefix bounds at once, those 1s should go on the **last** question marks: that choice gives the smallest possible 1-count for every prefix simultaneously, so if it fails, every other filling fails too.

## Steps
1. Precompute prefix counts of 1s in `s` and its total `ones`.
2. For each pattern: count fixed 1s and `?`. The number of `?` to turn into 1 is `need = ones - fixed`; reject if it is negative or larger than the number of `?`.
3. Scan the pattern, turning the first `free - need` question marks into 0 and the rest into 1, tracking the running count of 1s.
4. Reject as soon as the running count exceeds the prefix count of `s`; otherwise accept.

## Complexity
- **Time:** O(n * |strs|).
- **Space:** O(n).
