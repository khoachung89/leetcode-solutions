# 1717. Maximum Score From Removing Substrings

**Difficulty:** Medium · **Tags:** String, Stack, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-score-from-removing-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may repeatedly delete an `"ab"` from a string for `x` points or a `"ba"` for `y` points. Return the largest total score you can collect.

## Idea

Any other letter splits the string into independent segments of only `a` and `b`. Inside one segment, every deletion removes one `a` and one `b`, so the number of deletions is fixed by the letter counts; what we control is how many of them are the valuable kind.

Greedy: first remove the higher-scoring pair as many times as possible (a stack pass does this), then remove the other pair from what is left. After the first pass no high-scoring pair remains, so the leftover looks like `bbb...aaa` (for `"ab"` first) and every leftover `b`/`a` couple forms the cheaper pair: that is `min(count_a, count_b)` more deletions.

We do not need a real stack: when only two letters are in play, the stack is fully described by how many unmatched "first" letters it holds.

## Steps

1. Let `first, second` be the letters of the more valuable pair, scoring `big`; the other pair scores `small`.
2. Scan the string plus a sentinel. On `first`, count it. On `second`, match it with a pending `first` (add `big`) or count it as unmatched.
3. On any other character, add `min(cntFirst, cntSecond) * small` and reset both counters.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
