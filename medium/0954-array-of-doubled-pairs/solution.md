# 954. Array of Doubled Pairs

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/array-of-doubled-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether an array of even length can be split into pairs `(x, 2x)`.

## Idea

Look at the value with the smallest absolute value. Nothing in the array can be its half (that half would be smaller in absolute value), so every copy of it must pair with its double. Remove those pairs and repeat. Processing distinct values in order of absolute value with a count map does this in one pass. Sorting by absolute value (not by value) is what makes negatives work: for `-4`, the partner is `-8`, which is further from zero. Zero pairs only with itself, so it needs an even count.

## Steps

1. Count every value. If the count of 0 is odd, return false.
2. Go through the distinct nonzero values sorted by absolute value.
3. For value `x` with count `c > 0`: if `count[2x] < c`, return false; otherwise subtract `c` from `count[2x]`.
4. Return true.

## Complexity

- **Time:** O(n + k log k), where k is the number of distinct values.
- **Space:** O(k) for the counts.
