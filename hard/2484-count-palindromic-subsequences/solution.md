# 2484. Count Palindromic Subsequences

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-palindromic-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Given a string of digits, count the subsequences of length 5 that read the same both ways, modulo 10^9 + 7.

## Idea
A length-5 palindrome has the shape `a b x b a`. Fix the index of the middle character `x`: the answer for that middle is the number of pairs `(a, b)` taken in order to its left times the number of pairs `(b, a)` taken in order to its right, summed over all 100 digit combinations `(a, b)`.

Because there are only ten digits, the counts of ordered pairs fit in a 10 x 10 table. Keep one table for the prefix and one for the suffix and update both in O(10) as the middle slides right:
- Prefix: when index `i` joins the prefix, every earlier digit `x` forms a new pair `(x, s[i])`, so `prePair[x][s[i]] += preCnt[x]`.
- Suffix: when index `i` leaves the suffix (it becomes the middle), the pairs that started at it disappear: first decrement `sufCnt[s[i]]`, then `sufPair[s[i]][y] -= sufCnt[y]`.

## Steps
1. Build `sufCnt` and `sufPair` for the whole string by scanning right to left.
2. For each index `i` as the middle:
   - remove `s[i]` from the suffix tables;
   - add `prePair[a][b] * sufPair[b][a]` over all `a, b` to the total, modulo 10^9 + 7;
   - add `s[i]` to the prefix tables.
3. Return the total.

Pair counts reach about 5 * 10^7, so products need 64-bit integers (in JS each product stays below 2^53 and is reduced right away).

## Complexity
- **Time:** O(100 n).
- **Space:** O(100), independent of n.
