# 686. Repeated String Match

**Difficulty:** Medium · **Tags:** String, String Matching, Z Algorithm, Knuth–Morris–Pratt Algorithm, Boyer–Moore String-Search Algorithm · [Problem on LeetCode](https://leetcode.com/problems/repeated-string-match/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the fewest copies of string `a` laid end to end so that `b` appears inside the result, or `-1` if no number of copies works.

## Idea

Think of the infinite string `aaaa...`. If `b` occurs in it at all, it occurs at a start position inside the first copy of `a` (shifting by `|a|` gives the same text). So the earliest occurrence ends before index `|a| + |b|`. Run KMP over that prefix of the infinite string, reading character `i` as `a[i % |a|]`, so nothing is ever built. The first match ending at index `i` needs `i / |a| + 1` copies.

## Steps

1. Build the KMP failure table of `b`.
2. For `i` from 0 to `|a| + |b| - 1`, feed `a[i % |a|]` to the KMP matcher.
3. When the whole of `b` has matched at index `i`, return `i // |a| + 1`.
4. If the loop ends without a match, return `-1`.

## Complexity

- **Time:** O(|a| + |b|).
- **Space:** O(|b|) for the failure table.
