# 482. License Key Formatting

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/license-key-formatting/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A key is made of letters, digits and dashes. Rewrite it in upper case, split into groups of exactly `k` characters separated by single dashes, where only the first group may be shorter (but not empty).

## Idea

The old dashes carry no information, so drop them first and upper-case the rest. The only rule with a twist is that the short group sits at the **front**: groups are aligned to the right end of the key. So the first group has `len % k` characters (or a full `k` if that remainder is 0), and every later group has exactly `k`. A key made only of dashes becomes the empty string.

## Steps

1. Remove all dashes and convert to upper case; call the result `chars`.
2. If `chars` is empty, return `""`.
3. `first = len(chars) % k`, or `k` if that is 0. The first group is `chars[0:first]`.
4. Cut the rest into slices of `k` and join all groups with `-`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the cleaned string and the result.
