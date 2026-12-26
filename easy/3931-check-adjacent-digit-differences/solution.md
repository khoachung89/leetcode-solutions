# 3931. Check Adjacent Digit Differences

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/check-adjacent-digit-differences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Decide whether every two neighbouring digits of a digit string differ by at most 2.

## Idea
Compare each digit with the next one; a single pair that differs by more than 2 settles the answer.

## Steps
1. For each `i` from 0 to `n - 2`, if `|s[i] - s[i+1]| > 2`, return false.
2. Return true.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
