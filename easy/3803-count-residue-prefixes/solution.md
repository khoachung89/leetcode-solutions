# 3803. Count Residue Prefixes

**Difficulty:** Easy · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/count-residue-prefixes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the prefixes of a lowercase string whose number of different letters equals the prefix length taken modulo 3.

## Idea

Growing the prefix one character at a time only ever adds one letter to the set of letters seen so far, so the distinct count of every prefix comes from a single running set. Compare its size with `(i + 1) % 3` at each step.

Since the remainder is at most 2, only prefixes with one or two distinct letters can ever count; once a third letter appears nothing more matches, so we could stop early, but the plain scan is already linear.

## Steps

1. Keep a set `seen` and a counter.
2. For each index `i`, add `s[i]` to `seen`.
3. If `len(seen) == (i + 1) % 3`, increase the counter.
4. Return the counter.

## Complexity

- **Time:** O(n).
- **Space:** O(1): at most 26 letters in the set.
