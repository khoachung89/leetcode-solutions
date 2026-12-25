# 4021. Minimum Operations to Make a Rotated Palindrome I

**Difficulty:** Medium · **Tags:** Math, String, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Using left rotations and cyclic letter increments, make a lowercase string a palindrome with the fewest operations.

## Idea
Increments only change letters and rotations only move them, so the operations can be reordered: do all rotations first. Rotating more than `n - 1` times just repeats an earlier string, so try every rotation count `r` in `0..n-1` at cost `r`.

For a fixed string, mirrored letters `a` and `b` must become equal. We may increment either one, so the cheapest way is to raise the one that is behind in cyclic order: `min((a - b) mod 26, (b - a) mod 26)`. Sum over the pairs.

With `n <= 2000` this is O(n^2). Since the rotation cost alone grows with `r`, we can stop as soon as `r` (or a partial sum) reaches the best total found.

## Steps
1. For `r = 0..n-1`, start the cost at `r` and stop if it already reaches the best.
2. Add the cyclic pair cost of each mirrored pair of the rotated string.
3. Keep the minimum.

## Complexity
- **Time:** O(n^2) in the worst case.
- **Space:** O(n) (O(1) beyond the letter codes).
