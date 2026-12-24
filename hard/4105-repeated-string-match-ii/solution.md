# 4105. Repeated String Match II

**Difficulty:** Hard · **Tags:** Math, String, String Matching, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/repeated-string-match-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Decide whether `b` written `y` times in a row appears inside `a` written `x` times in a row, where `x` and `y` can be up to 10^9.

## Idea
Any occurrence inside `a` repeated can be shifted by whole copies of `a` so that it starts at an offset `o < len(a)`; it then fits if `o + len(b) * y <= len(a) * x`. Matching at offset `o` means `b[i mod |b|] == a[(o + i) mod |a|]` for every `i` below the pattern length. The pair of residues repeats every `lcm(|a|, |b|)` characters (at most 9900), so it is enough to check `i` below `min(length, lcm)`. Smaller offsets fit more easily, so try them in increasing order and stop once the pattern would overflow.

## Steps
1. Let `length = |b| * y` (64-bit) and `check = min(length, lcm(|a|, |b|))`.
2. For `o = 0 .. |a| - 1` while `o + length <= |a| * x`: compare the first `check` characters of the pattern with `a` starting at `o` cyclically.
3. Return true on the first full match, false otherwise.

## Complexity
- **Time:** O(|a| * lcm(|a|, |b|)).
- **Space:** O(1).
