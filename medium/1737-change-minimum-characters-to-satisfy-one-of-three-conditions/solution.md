# 1737. Change Minimum Characters to Satisfy One of Three Conditions

**Difficulty:** Medium · **Tags:** Hash Table, String, Counting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/change-minimum-characters-to-satisfy-one-of-three-conditions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two lowercase strings may have any of their characters rewritten, one operation per character. Find the fewest operations so that either every letter of the first string is smaller than every letter of the second, or the other way round, or both strings consist of one and the same letter.

## Idea

Only the letter counts matter, not the positions. "Every letter of `a` is below every letter of `b`" means there is a split letter `i` (from `a` to `y`) with `a` using only letters `<= i` and `b` only letters `> i`. For a fixed split the cost is the letters of `a` above it plus the letters of `b` at or below it, which a running prefix count gives in O(1). The third condition costs everything except the letter that is already most common across both strings.

## Steps

1. Count the 26 letters of `a` and of `b`.
2. Condition 3: `len(a) + len(b) - max over c of (countA[c] + countB[c])`.
3. Walk the split letter `i` from 0 to 24, keeping `pa` and `pb`, the letters of `a` and `b` that are `<= i`.
4. `a` below `b` costs `(len(a) - pa) + pb`; `b` below `a` costs `(len(b) - pb) + pa`. Keep the minimum.
5. The split never goes past `y`: nothing can be strictly greater than `z`.

## Complexity

- **Time:** O(m + n + 26) to count and scan the splits.
- **Space:** O(26) for the counts.
