# 1400. Construct K Palindrome Strings

**Difficulty:** Medium · **Tags:** Hash Table, String, Greedy, Counting · [Problem on LeetCode](https://leetcode.com/problems/construct-k-palindrome-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether all letters of `s` can be split into exactly `k` non-empty palindromes, each letter used exactly once.

## Idea

Only the letter counts matter, since the letters may be rearranged freely. A palindrome can hold at most one letter with an odd count (in its centre); every other letter must come in pairs.

- **Lower bound:** each letter with an odd count forces a separate palindrome, so we need `odd <= k`.
- **Upper bound:** each palindrome needs at least one letter, so we need `k <= len(s)`.

Both conditions together are also enough. Peel off `k - 1` one-letter palindromes so that the letters left over still have at most one odd count: first one copy of each odd-count letter (at most `k - 1` of them; if `odd == k` the last odd letter stays behind), then whole pairs split into two single letters, and, if one more single is still missing, one letter of a pair, which leaves exactly one odd count behind. Because `k <= len(s)`, at least one letter remains, and the leftover letters, with at most one odd count, arrange into the last palindrome. So the answer is simply `odd <= k <= len(s)`.

## Steps

1. If `k > len(s)`, return false.
2. Count each letter; let `odd` be the number of letters with an odd count.
3. Return `odd <= k`.

## Complexity

- **Time:** O(n).
- **Space:** O(1), 26 counters.
