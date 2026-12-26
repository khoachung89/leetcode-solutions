# 1781. Sum of Beauty of All Substrings

**Difficulty:** Medium · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/sum-of-beauty-of-all-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The beauty of a string is the count of its most frequent letter minus the count of its least frequent letter (counting only letters that appear). Add up the beauty of every substring of a lowercase string.

## Idea

There are about n²/2 substrings, and with n up to 500 that is roughly 125,000, so we can afford to look at every one, but not to recount each from scratch. Fix the start `i` and extend the end `j` one letter at a time: the letter counts of `s[i..j]` are the counts of `s[i..j-1]` plus one. Then a scan of the 26 counters gives the largest and smallest non-zero count.

## Steps

1. For each start `i`, reset 26 counters.
2. For each end `j >= i`, increment the counter of `s[j]`.
3. Scan the counters for the maximum and the minimum non-zero value and add their difference to the total.
4. Return the total.

## Complexity

- **Time:** O(26 · n²).
- **Space:** O(26) = O(1).
