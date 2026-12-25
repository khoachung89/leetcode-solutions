# 3720. Lexicographically Smallest Permutation Greater Than Target

**Difficulty:** Medium · **Tags:** Hash Table, String, Greedy, Counting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/lexicographically-smallest-permutation-greater-than-target/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rearrange the letters of `s` into the smallest string (in dictionary order) that is strictly greater than `target`, a string of the same length. Return `""` if every rearrangement is at most `target`.

## Idea

A string `x` is greater than `target` exactly when, at the first position `i` where they differ, `x[i] > target[i]`. So the answer looks like `target[:i] + c + rest`, with `c > target[i]`. To make it as small as possible:

- share the **longest** possible prefix with `target` (a longer shared prefix beats any shorter one, since at the first differing position the shorter one has the bigger letter);
- for that `i`, pick the **smallest** available letter `c > target[i]`;
- write the remaining letters in increasing order.

`target[:i]` must be spellable from the letters of `s`. Find the longest spellable prefix `p` once, then try `i` from `min(p, n - 1)` down to 0, giving letter `target[i]` back to the counts as `i` shrinks. The first `i` that has a usable bigger letter gives the answer.

## Steps

1. Count the letters of `s`; consume `target[0], target[1], ...` while possible to get `p`.
2. For `i` from `min(p, n - 1)` down to 0: if `i < p`, put `target[i]` back in the counts. Look for the smallest letter `c > target[i]` with a positive count.
3. If found, return `target[:i] + c + (remaining letters sorted)`.
4. If no `i` works, return `""`.

## Complexity

- **Time:** O(26 · n)
- **Space:** O(n) for the answer.
