# 3880. Minimum Absolute Difference Between Two Values

**Difficulty:** Easy · **Tags:** Array, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/minimum-absolute-difference-between-two-values/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
The array holds only 0, 1 and 2. Find the smallest distance between the index of a 1 and the index of a 2, or `-1` if the array lacks one of the two values.

## Idea
Checking every (1, 2) pair works for the small limits, but one pass is enough. For any closest pair, look at whichever of the two comes later: its partner is the most recent opposite value before it, since an earlier one is only further away. So while scanning, remember the latest index of a 1 and of a 2; at each 1 compare with the latest 2, at each 2 with the latest 1.

## Steps
1. `last1 = last2 = -1`, `best = -1`.
2. For each index `i`: if `nums[i]` is 1, set `last1 = i` and, if `last2 >= 0`, try `i - last2`; if it is 2, do the mirror. Skip zeros.
3. Return `best`.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
