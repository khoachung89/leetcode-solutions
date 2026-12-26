# 1621. Number of Sets of K Non-Overlapping Line Segments

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming, Combinatorics, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/number-of-sets-of-k-non-overlapping-line-segments/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are `n` points on a line at positions `0..n-1`. Count, modulo 10^9 + 7, the ways to draw exactly `k` segments, each covering at least one unit, whose endpoints are among the points and which never overlap except that one may end where the next begins.

## Idea

A DP over "current point, segments drawn, whether a segment is open" works in O(n·k) with prefix sums, but there is a cleaner counting argument. The trouble with choosing `2k` endpoints directly is that adjacent segments may share a point. Fix that by **stretching**: after the end of every segment except the last, insert one extra copy of that point. Now there are `n + k - 1` points and the `k` segments use `2k` pairwise distinct points: the 1st, 3rd, 5th, ... chosen point is a start and the next one is its end. Conversely, any choice of `2k` distinct points among `n + k - 1` gives exactly one valid set once the copies are collapsed. So the answer is the binomial coefficient `C(n + k - 1, 2k)`.

## Steps

1. Let `m = n + k - 1`, `r = 2k`.
2. Compute `m · (m-1) · ... · (m-r+1)` and `r!`, both modulo 10^9 + 7.
3. Divide by multiplying with the modular inverse of `r!`, computed by Fermat's little theorem as `(r!)^(MOD-2)`.

JavaScript and TypeScript use `BigInt`, because products of two numbers near 10^9 exceed 2^53.

## Complexity

- **Time:** O(k + log MOD).
- **Space:** O(1).
