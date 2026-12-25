# 3922. Minimum Flips to Make Binary String Coherent

**Difficulty:** Medium · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/minimum-flips-to-make-binary-string-coherent/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Flip as few bits of a binary string as possible so that neither `011` nor `110` appears as a subsequence (not necessarily contiguous).

## Idea
Describe all strings that avoid both patterns. With fewer than two `1`s nothing can go wrong. With at least two `1`s, any `0` must have at most one `1` before it (else `110`) and at most one `1` after it (else `011`). So if there is any `0`, there are exactly two `1`s and every `0` sits between them. The coherent strings are therefore:
1. all ones;
2. at most one `1`;
3. `1 0...0 1`: ones exactly at the first and last position (needs length at least 2).

The cost of turning `s` into each shape is a simple count:
1. the number of zeros;
2. `ones - 1` (keep one `1`), or 0 if there is none;
3. the ends that are not `1`, plus the `1`s strictly inside.

The answer is the minimum. An exhaustive check over all strings up to length 9 agrees.

## Steps
1. Count `ones` and `zeros`.
2. `best = min(zeros, max(ones - 1, 0))`.
3. If `n >= 2`, also try `(s[0] != '1') + (s[n-1] != '1') + (ones inside)`.
4. Return `best`.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
