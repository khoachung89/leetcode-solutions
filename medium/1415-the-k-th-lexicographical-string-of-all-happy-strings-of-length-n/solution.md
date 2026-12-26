# 1415. The k-th Lexicographical String of All Happy Strings of Length n

**Difficulty:** Medium · **Tags:** String, Backtracking · [Problem on LeetCode](https://leetcode.com/problems/the-k-th-lexicographical-string-of-all-happy-strings-of-length-n/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A "happy" string uses only `a`, `b`, `c` and never repeats a letter in two neighbouring positions. Among all happy strings of length `n` in sorted order, return the `k`-th one, or an empty string if there are fewer than `k`.

## Idea

The first letter has 3 choices and every later letter has exactly 2 (anything but the previous letter), so there are `3 * 2^(n-1)` happy strings. Fixing a prefix of length `i` leaves exactly `2^(n-i)` completions. That lets us skip whole blocks instead of generating strings: like reading the digits of a number in a mixed radix, the 0-based rank `k - 1` tells us each letter directly.

## Steps

1. Let `block = 2^(n-1)`. If `k > 3 * block`, return `""`.
2. Set `k = k - 1`. The first letter is `"abc"[k / block]`; keep `k % block`.
3. For each next position, halve `block`, list the two letters different from the previous one in alphabetical order, pick `options[k / block]` and keep `k % block`.
4. Join the letters.

## Complexity

- **Time:** O(n), one constant-time choice per position.
- **Space:** O(n) for the answer.
