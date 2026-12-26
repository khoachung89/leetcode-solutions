# 4125. Find the Mirror Exception

**Difficulty:** Easy · **Tags:** Array, Hash Table, Math · [Problem on LeetCode](https://leetcode.com/problems/find-the-mirror-exception/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A value in the array is the exception if writing its digits backwards (dropping leading zeros, so 10 becomes 1) gives a number that does not occur in the array. At most one distinct value is an exception; return it, or -1.

## Idea
Put the values in a hash set, then for each distinct value check whether its digit reversal is in the set. The first value that fails is the answer, since the problem promises there is at most one.

## Steps
1. Build a set of the values.
2. For each distinct value `x`, reverse its digits arithmetically (`r = r * 10 + x % 10`), which drops leading zeros automatically.
3. If the reversal is not in the set, return `x`. If none fails, return -1.

## Complexity
- **Time:** O(n * d), where d is the number of digits (at most 3 here).
- **Space:** O(n) for the set.
