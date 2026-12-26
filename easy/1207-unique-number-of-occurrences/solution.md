# 1207. Unique Number of Occurrences

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/unique-number-of-occurrences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether every distinct value in an integer array appears a different number of times from every other distinct value.

## Idea

Count each value with a hash map. The occurrence counts are all different exactly when putting them into a set loses nothing: the set's size equals the number of distinct values.

## Steps

1. Build a map from value to its count.
2. Put the counts into a set.
3. Return whether the set has as many entries as the map.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the map and set.
