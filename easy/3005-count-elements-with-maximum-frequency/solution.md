# 3005. Count Elements With Maximum Frequency

**Difficulty:** Easy · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-elements-with-maximum-frequency/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the highest number of times any value occurs, then add up the occurrences of all values that reach that count.

## Idea

Count each value with a hash map. The largest count is `top`; every value with count `top` contributes `top` elements, so the answer is the sum of those counts.

## Steps

1. Count frequencies.
2. Find the maximum frequency `top`.
3. Sum the frequencies equal to `top`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the counts.
