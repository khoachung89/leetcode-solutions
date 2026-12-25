# 3335. Total Characters in String After Transformations I

**Difficulty:** Medium · **Tags:** Hash Table, Math, String, Dynamic Programming, Counting · [Problem on LeetCode](https://leetcode.com/problems/total-characters-in-string-after-transformations-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In one round every letter is replaced by the next letter of the alphabet, except `'z'`, which turns into the two letters `"ab"`. After `t` rounds, report the length of the string modulo 10^9 + 7.

## Idea

The order of the letters never matters, only how many of each letter there are. So keep 26 counters and apply a round to the counters: the count of `c` moves to `c + 1`, and the count of `'z'` is added to both `'a'` and `'b'`. The string itself (which can grow exponentially) is never built.

## Steps

1. Count each letter of `s`.
2. Repeat `t` times: build a new array where `new[c + 1] = cnt[c]` for `c < 25`, `new[0] = cnt[25]` and `new[1] += cnt[25]` (mod 10^9 + 7).
3. Return the sum of the counters modulo 10^9 + 7.

## Complexity

- **Time:** O(n + 26·t).
- **Space:** O(26).
