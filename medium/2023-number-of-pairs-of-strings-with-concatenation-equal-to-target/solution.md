# 2023. Number of Pairs of Strings With Concatenation Equal to Target

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/number-of-pairs-of-strings-with-concatenation-equal-to-target/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a list of digit strings and a target string, count the ordered pairs of *different positions* `(i, j)` such that `nums[i]` followed by `nums[j]` spells exactly the target.

## Idea

Trying every pair is O(n^2) string work. Instead fix the first string: if `nums[i]` is a prefix of the target, its partner is completely determined, it must equal the remaining suffix `target[len(nums[i]):]`. So the question becomes "how many strings equal this suffix?", which a frequency map answers in O(1).

The only trap is pairing a string with itself. When the suffix equals `nums[i]` itself (the target is some string written twice), `nums[i]` is counted in the map, so subtract one.

## Steps

1. Build a frequency map of all strings.
2. For each `s` in `nums` that is a prefix of `target`, let `rest` be the rest of the target.
3. Add `count[rest]`, minus 1 if `rest == s`.
4. Return the sum.

## Complexity

With `n` strings and target length `L`:

- **Time:** O(n * L) for the prefix checks, slicing and hashing.
- **Space:** O(n * L) for the frequency map.
