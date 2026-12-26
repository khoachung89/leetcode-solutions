# 1540. Can Convert String in K Moves

**Difficulty:** Medium · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/can-convert-string-in-k-moves/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Move number `i` (for `i = 1 .. k`) may either do nothing or shift one not-yet-touched position of `s` forward by `i` letters, wrapping from `z` to `a`. Decide whether `s` can become `t`.

## Idea

Each position needs a fixed forward shift `d = (t[c] - s[c]) mod 26`, and a move numbered `i` shifts by `d` exactly when `i ≡ d (mod 26)`. The moves that fit a shift of `d` are `d, d + 26, d + 52, ...`, each usable by only one position. So if `m` positions need shift `d`, the last of them has to wait for move `d + 26 · (m - 1)`. The answer is yes when, for every `d` from 1 to 25, that move number is at most `k`. Shifts of 0 need no move at all.

## Steps

1. If the lengths differ, return `false`.
2. Keep `used[d]`, the number of positions seen so far that need shift `d`.
3. For each position with `d > 0`: if `d + 26 · used[d] > k`, return `false`; otherwise increment `used[d]`.
4. Return `true`.

## Complexity

- **Time:** O(n).
- **Space:** O(1), 26 counters.
