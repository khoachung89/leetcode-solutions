# 467. Unique Substrings in Wraparound String

**Difficulty:** Medium · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/unique-substrings-in-wraparound-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Think of the alphabet written in a loop forever: `...xyzabcd...`. Count how many **distinct** non-empty substrings of `s` also appear in that endless loop, i.e. substrings in which each letter is the one right after the previous letter (with `z` followed by `a`).

## Idea

A valid substring is completely determined by its last letter and its length: once you know it ends in `d` and has length 3, it must be `bcd`. So the distinct valid substrings ending in letter `c` are exactly those of lengths `1..L`, where `L` is the longest valid run in `s` that ends with `c`. Counting distinct substrings therefore reduces to computing, for each of the 26 letters, the longest consecutive run ending there, and adding those 26 numbers. Duplicates disappear automatically because we take a maximum, not a sum, per letter.

## Steps

1. Keep `run`, the length of the current consecutive run, and `longest[26]`.
2. For each position: if the letter follows the previous one in the loop (`(cur - prev) mod 26 == 1`), extend the run; otherwise restart it at 1.
3. Update `longest[letter] = max(longest[letter], run)`.
4. Return the sum of `longest`.

## Complexity

- **Time:** O(n).
- **Space:** O(1): 26 counters.
