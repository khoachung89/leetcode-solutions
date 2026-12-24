# 2151. Maximum Good People Based on Statements

**Difficulty:** Hard · **Tags:** Array, Backtracking, Bit Manipulation, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/maximum-good-people-based-on-statements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each person is either good (always tells the truth) or bad (may say anything). A matrix records what each person claimed about each other person: good, bad, or nothing. Find the largest number of people who can be good in some assignment consistent with all statements.

## Idea

There are at most 15 people, so only 2^15 = 32768 possible good/bad assignments: try them all as bitmasks. Statements by bad people carry no information, so an assignment is consistent exactly when every statement made by a person marked good agrees with the mask. Among consistent masks, keep the largest popcount. Skipping masks that cannot beat the current best saves time.

## Steps

1. For every mask from 0 to `2^n - 1` (bit `i` set means person `i` is good):
   - Count its set bits; skip it if that is not more than the best so far.
   - For each good person `i` and each `j` with a statement (not 2), require `statements[i][j]` to equal bit `j` of the mask.
   - If all checks pass, record the popcount as the new best.
2. Return the best.

## Complexity

- **Time:** O(2^n · n^2); about 7 million basic checks for n = 15.
- **Space:** O(1).
