# 2663. Lexicographically Smallest Beautiful String

**Difficulty:** Hard · **Tags:** String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/lexicographically-smallest-beautiful-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string over the first `k` letters is beautiful when it contains no palindrome of length 2 or more. Given a beautiful string, return the smallest beautiful string of the same length that is strictly larger, or an empty string if none exists.

## Idea

Any palindrome of length at least 2 contains one of length 2 or 3 at its centre, so a string is beautiful exactly when every character differs from the one and the two before it. To get the next larger string we raise one position as far right as possible, and make everything after it as small as possible. Scan from the right: at position `i`, try letters bigger than the current one that differ from positions `i - 1` and `i - 2`. On the first success, refill the tail greedily: each later position takes the smallest letter differing from its two left neighbours. Since only two letters are forbidden and `k >= 4`, a choice among `a`, `b`, `c` always exists, so the refill never fails.

## Steps

1. Convert the string to letter indices.
2. For `i` from right to left, try `c` from `s[i] + 1` to `k - 1`; accept the first `c` not equal to the two previous letters.
3. Then for every `j > i`, set the smallest letter not equal to `s[j - 1]` and `s[j - 2]`.
4. If no position can be raised, return an empty string.

## Complexity

- **Time:** O(n * k) in the worst case (a constant number of letters per position in practice).
- **Space:** O(n) for the character array.
