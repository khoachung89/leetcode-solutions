# 2506. Count Pairs Of Similar Strings

**Difficulty:** Easy · **Tags:** Array, Hash Table, String, Bit Manipulation, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-pairs-of-similar-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two words are similar when they use exactly the same set of distinct letters (how often each letter appears does not matter). Count the index pairs `i < j` whose words are similar.

## Idea

Reduce each word to a 26-bit mask with bit `c` set when letter `c` appears. Two words are similar exactly when their masks are equal, so the problem becomes counting pairs of equal integers. Walking the list once, each word pairs with every earlier word that had the same mask.

## Steps

1. Keep a map from mask to how many words so far had that mask.
2. For each word, build its mask by OR-ing `1 << (letter - 'a')`.
3. Add the current count for that mask to the answer, then increment it.

## Complexity

- **Time:** O(total length of all words).
- **Space:** O(n) for the map in the worst case.
