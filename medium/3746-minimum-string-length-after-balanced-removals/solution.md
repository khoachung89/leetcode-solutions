# 3746. Minimum String Length After Balanced Removals

**Difficulty:** Medium · **Tags:** String, Stack, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-string-length-after-balanced-removals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The string holds only `'a'` and `'b'`. You may repeatedly delete a contiguous piece that has as many `'a'` as `'b'`. Return the shortest length you can reach.

## Idea

- **Invariant:** each deletion removes equally many of both letters, so the difference `|#a - #b|` never changes. The final length is at least that difference.
- **Reachability:** while both letters are still present, somewhere an `'a'` stands next to a `'b'`, and that two-letter piece is balanced. Deleting it keeps the difference and shrinks the string by 2. Repeat until one letter is gone; then exactly `|#a - #b|` characters are left.

So the answer is just the difference of the two counts. (A stack that cancels an incoming letter against an opposite letter on top gives the same result and simulates the process.)

## Steps

1. Count the `'a'` characters.
2. Return `|#a - (n - #a)|`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
