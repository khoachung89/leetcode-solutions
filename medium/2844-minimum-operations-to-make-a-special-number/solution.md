# 2844. Minimum Operations to Make a Special Number

**Difficulty:** Medium · **Tags:** Math, String, Greedy, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-a-special-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A non-negative integer is given as a digit string. One operation deletes one digit (deleting all of them leaves 0). Find the fewest deletions that make the number divisible by 25.

## Idea

A number is a multiple of 25 exactly when it is 0 or its last two digits are `00`, `25`, `50` or `75`. For each of those four endings we try to keep the ending as late in the string as possible: take the rightmost occurrence of the last digit, then the rightmost occurrence of the first digit before it. Everything after the first kept digit, except the second kept digit, is deleted. Choosing the rightmost positions never hurts, because it only shortens the tail we must remove.

There is also the result 0: delete every digit (n operations), or delete all but one `0` (n - 1 operations).

## Steps

1. Start with `best = n - 1` if the string contains a `0`, else `best = n`.
2. For each ending `ab` in `00, 25, 50, 75`:
   1. Let `j` be the last index of `b`; skip if there is none or `j = 0`.
   2. Let `i` be the last index of `a` before `j`; skip if none.
   3. The deletions are `n - i - 2` (all digits after `i` except `num[j]`).
3. Return the minimum.

## Complexity

- **Time:** O(n), four pairs of backward scans.
- **Space:** O(1).
