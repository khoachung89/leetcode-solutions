# 3403. Find the Lexicographically Largest String From the Box I

**Difficulty:** Medium · **Tags:** Two Pointers, String, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A word is cut into exactly `numFriends` non-empty pieces in every possible way, and every piece from every cut is collected. Return the lexicographically largest piece collected.

## Idea

Any substring that leaves room for the other `numFriends - 1` friends can appear as a piece, so a piece can be at most `n - numFriends + 1` letters long. For a fixed start position, extending a string never makes it smaller (a string is smaller than its own extension), so from each start the best candidate is the longest allowed piece. The answer is the maximum of these `n` candidates. With one friend the whole word is the only piece.

## Steps

1. If `numFriends == 1`, return `word`.
2. `longest = n - numFriends + 1`.
3. For each start `i`, take `word[i : i + longest]` (shorter near the end) and keep the largest.

## Complexity

- **Time:** O(n · (n - numFriends)), each of the n candidates is built and compared in linear time; fine for n up to 5000.
- **Space:** O(n) for the current candidate.

A linear-time version finds the last suffix in lexicographic order (as in problem 1163) and cuts it to `longest`.
