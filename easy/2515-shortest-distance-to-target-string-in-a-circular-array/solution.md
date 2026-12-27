# 2515. Shortest Distance to Target String in a Circular Array

**Difficulty:** Easy · **Tags:** Array, String · [Problem on LeetCode](https://leetcode.com/problems/shortest-distance-to-target-string-in-a-circular-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The words form a ring: after the last comes the first again. Starting at a given index and stepping one position left or right at a time, find the fewest steps to reach a word equal to the target, or `-1` if the target never occurs.

## Idea

Between two positions `i` and `j` on a ring of size `n` there are exactly two routes: the direct one of `|i - j|` steps and the wrap-around one of `n - |i - j|` steps. So each occurrence of the target has distance `min(d, n - d)`, and the answer is the smallest such distance over all occurrences.

## Steps

1. For every index `i` with `words[i] == target`, compute `d = |i - startIndex|` and `min(d, n - d)`.
2. Keep the minimum; return `-1` if no index matched.

## Complexity

- **Time:** O(n · L) where `L` bounds the string comparison length.
- **Space:** O(1).
