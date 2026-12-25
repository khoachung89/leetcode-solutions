# 3983. Subsequence After One Replacement

**Difficulty:** Medium · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/subsequence-after-one-replacement/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We may change at most one character of `s` to any letter. Decide whether `s` can then be read inside `t` as a subsequence.

## Idea

If we change `s[i]`, the changed character matches any letter, so it just needs one free slot of `t` between where `s[:i]` is matched and where `s[i+1:]` is matched. Greedy matching makes both sides as compact as possible:

- `pre[i]`: match `s[:i]` from the left, taking each character as early as possible; `pre[i]` is the first index of `t` still free.
- `suf[i]`: match `s[i:]` from the right, taking each character as late as possible; `suf[i]` is the index where that match starts (`suf[m] = n`).

Earliest-left and latest-right leave the widest possible gap, so position `i` works exactly when `pre[i] < suf[i + 1]` (there is at least one index in between) and `pre[i]` is a real index. If `s` already fits (`pre[m]` finite), no change is needed. When `s` is longer than `t`, it can never fit.

## Steps

1. If `len(s) > len(t)`, return false.
2. Fill `pre` with a left-to-right two-pointer scan (mark impossible prefixes as `n + 1`); if `pre[m] ≤ n`, return true.
3. Fill `suf` with a right-to-left scan (impossible suffixes as -1).
4. Return true if some `i` has `pre[i] < n` and `suf[i + 1] > pre[i]`.

## Complexity

- **Time:** O(m + n), each scan moves its pointer over `t` once.
- **Space:** O(m) for the two arrays.
