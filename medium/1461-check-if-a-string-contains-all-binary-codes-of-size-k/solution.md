# 1461. Check If a String Contains All Binary Codes of Size K

**Difficulty:** Medium · **Tags:** Hash Table, String, Bit Manipulation, Rolling Hash, Hash Function, Directed Acyclic Graph · [Problem on LeetCode](https://leetcode.com/problems/check-if-a-string-contains-all-binary-codes-of-size-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a string of `0`s and `1`s and a length `k`, decide whether every one of the `2^k` binary strings of length `k` appears somewhere in it as a substring.

## Idea

There are `n - k + 1` windows of length `k`; we must see `2^k` distinct ones. Storing each window as a substring costs O(k) per window. Instead read each window as a `k`-bit number: moving one step right shifts the number left by one, adds the new bit and masks off the bit that left (`code = ((code << 1) | bit) & (2^k - 1)`). Mark each number in a boolean array of size `2^k` and count how many distinct ones appear. If there are fewer windows than `2^k`, the answer is `false` immediately.

## Steps

1. If `n - k + 1 < 2^k`, return `false`.
2. Walk the string keeping `code`, the last `k` bits as an integer.
3. Once at least `k` characters are read, mark `code` as seen if new and increase `found`.
4. Return `true` as soon as `found == 2^k`; otherwise `false` at the end.

## Complexity

- **Time:** O(n), O(1) per character.
- **Space:** O(2^k) for the seen array (at most about one million entries for `k = 20`).
