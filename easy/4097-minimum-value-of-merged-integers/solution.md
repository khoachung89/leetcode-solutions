# 4097. Minimum Value of Merged Integers

**Difficulty:** Easy · **Tags:** none listed on LeetCode yet · [Problem on LeetCode](https://leetcode.com/problems/minimum-value-of-merged-integers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Glue each pair of neighbours `(nums[0], nums[1])`, `(nums[2], nums[3])`, ... into one number by writing their digits one after the other, and return the smallest result.

## Idea
A direct simulation: concatenate the decimal strings of each pair and convert back. With values up to 1000 the merged number has at most 8 digits and fits an int.

## Steps
1. Walk over the even indices `i`.
2. Form the number from `str(nums[i]) + str(nums[i + 1])`.
3. Keep the minimum.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
