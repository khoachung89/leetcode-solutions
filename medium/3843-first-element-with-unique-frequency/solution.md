# 3843. First Element with Unique Frequency

**Difficulty:** Medium · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/first-element-with-unique-frequency/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Scanning from the left, return the first value whose number of occurrences is shared by no other distinct value; return -1 if there is none.

## Idea
Two levels of counting: first count each value (`freq`), then count how many distinct values have each count (`freqOfFreq`). A value qualifies when `freqOfFreq[freq[x]] == 1`. A final left-to-right scan returns the first one.

## Steps
1. Build `freq` over `nums`.
2. Build `freqOfFreq` over `freq`'s values.
3. Return the first `x` in `nums` with `freqOfFreq[freq[x]] == 1`, else -1.

## Complexity
- **Time:** O(n).
- **Space:** O(n).
