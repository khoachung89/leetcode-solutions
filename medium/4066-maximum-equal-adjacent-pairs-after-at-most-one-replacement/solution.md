# 4066. Maximum Equal Adjacent Pairs After at Most One Replacement

**Difficulty:** Medium · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/maximum-equal-adjacent-pairs-after-at-most-one-replacement/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
You may once rename every occurrence of one value `x` to another value `y`. Maximise the number of neighbouring positions holding equal values.

## Idea
Look at what the renaming does to each adjacent pair:
- an equal pair stays equal (both sides are renamed together, or neither is);
- a pair made of exactly `x` and `y` becomes equal;
- every other unequal pair stays unequal.

Nothing is ever lost, and the only gain is the number of adjacent pairs whose two values are `{x, y}`. So the answer is the number of equal pairs plus the largest count of any unordered pair of distinct neighbouring values.

## Steps
1. Walk the adjacent pairs; count equal ones in `base`.
2. For an unequal pair, increase the counter of the key `(min, max)`.
3. Return `base` plus the largest counter (0 if there is none).

Keys need care: values reach 10^9, so in C# combine them into a 64-bit number and in JS/TS use a string.

## Complexity
- **Time:** O(n).
- **Space:** O(n) for the counters.
