# 2186. Minimum Number of Steps to Make Two Strings Anagram II

**Difficulty:** Medium · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In one step you may append any letter to either of two strings. Find the fewest steps that make the two strings anagrams of each other.

## Idea

Letters can only be added, never removed. For each letter, the string that has fewer copies must receive the difference, and nothing more is needed. So the answer is the sum, over the 26 letters, of `|count in s - count in t|`.

## Steps

1. `diff[c] = count of c in s - count of c in t`.
2. Return the sum of `|diff[c]|`.

## Complexity

- **Time:** O(|s| + |t|).
- **Space:** O(1), 26 counters.
