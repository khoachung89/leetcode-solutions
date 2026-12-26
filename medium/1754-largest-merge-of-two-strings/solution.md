# 1754. Largest Merge Of Two Strings

**Difficulty:** Medium · **Tags:** Two Pointers, String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/largest-merge-of-two-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Build one string by repeatedly moving the first character of either word to the end of the result until both words are used up. Return the lexicographically largest result.

## Idea
When the two front characters differ, take the larger one. When they are equal, the choice matters for later: take from the word whose whole remaining suffix is lexicographically larger, because that keeps the better characters reachable sooner. Comparing suffixes handles both cases at once (a suffix that is a prefix of the other counts as smaller, so we take from the longer one and keep its extra letters available).

## Steps
1. Keep pointers `i` and `j` into `word1` and `word2`.
2. While both have characters left, compare `word1[i:]` with `word2[j:]`; append the front character of the larger suffix and advance that pointer.
3. Append whatever remains of either word.

## Complexity
- **Time:** O((m + n)^2) in the worst case, since each suffix comparison can scan O(m + n) characters.
- **Space:** O(m + n) for the result (plus temporary suffixes in Python/JS).
