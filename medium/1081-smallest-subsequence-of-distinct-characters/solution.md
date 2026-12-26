# 1081. Smallest Subsequence of Distinct Characters

**Difficulty:** Medium · **Tags:** String, Stack, Greedy, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/smallest-subsequence-of-distinct-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

From a lowercase string, pick a subsequence that uses every distinct letter exactly once and is the smallest such subsequence in dictionary order. (Same task as LeetCode 316.)

## Idea

Build the answer left to right in a stack. When a new letter `c` arrives and is not yet used, look at the top of the stack: if the top is larger than `c` **and** that letter shows up again later in the string, it is strictly better to drop it now and take it again later, because then `c` moves one place to the front. Keep popping while this holds. A letter that never appears again must stay, which keeps every letter in the answer.

## Steps

1. Record the last index of every letter.
2. Scan the string. Skip a letter already in the stack.
3. While the top is larger than the current letter and its last index is after the current position, pop it and mark it unused.
4. Push the current letter and mark it used.
5. Join the stack.

## Complexity

- **Time:** O(n), each letter is pushed and popped at most once.
- **Space:** O(1) extra besides the answer: at most 26 letters in the stack.
