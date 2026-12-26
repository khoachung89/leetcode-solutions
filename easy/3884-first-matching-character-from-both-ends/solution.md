# 3884. First Matching Character From Both Ends

**Difficulty:** Easy · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/first-matching-character-from-both-ends/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Pair position `i` of a lowercase string with its mirror position `n - 1 - i`. Return the smallest `i` whose two characters are equal, or `-1` if no pair matches.

## Idea
Move one pointer from the left and one from the right at the same speed. Index `i` and index `n - 1 - i` give the same pair as index `n - 1 - i` and `i`, so if no pair matches in the first half, none matches in the second either, and scanning `i` up to the middle is enough. When `n` is odd the middle index is paired with itself, so it always matches: the answer is then never `-1`.

## Steps
1. For `i` from `0` to `ceil(n / 2) - 1`: if `s[i] == s[n - 1 - i]`, return `i`.
2. Return `-1`.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
