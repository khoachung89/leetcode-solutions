# 848. Shifting Letters

**Difficulty:** Medium · **Tags:** Array, String, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/shifting-letters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A lowercase string and an array of shift amounts are given. The `i`-th amount moves every one of the first `i + 1` letters forward in the alphabet by that many steps (wrapping `z` to `a`). Return the string after all shifts.

## Idea

Letter `i` is shifted by every amount whose prefix covers it, i.e. by `shifts[i] + shifts[i+1] + ... + shifts[n-1]`. That is a suffix sum, which we can build in one right-to-left pass. Only the total modulo 26 matters, so we reduce it as we go; this also keeps the running sum small even when the amounts are near 10⁹.

## Steps

1. Walk `i` from `n - 1` down to 0, keeping `total = (total + shifts[i]) mod 26`.
2. Shift letter `i` by `total`: `(s[i] - 'a' + total) mod 26 + 'a'`.
3. Join the letters.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the output string.
