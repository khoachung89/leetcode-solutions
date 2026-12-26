# 1668. Maximum Repeating Substring

**Difficulty:** Easy · **Tags:** String, Dynamic Programming, String Matching · [Problem on LeetCode](https://leetcode.com/problems/maximum-repeating-substring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the largest `k` such that `word` written `k` times in a row appears somewhere inside `sequence` (0 if `word` itself does not appear).

## Idea

The property is monotone: if `word` repeated `k` times occurs, then `word` repeated `k - 1` times occurs too (it is a prefix of the longer one). So just try `k = 1, 2, 3, ...` with a substring search and stop at the first failure. The repetition can never be longer than `sequence`, so there are at most `len(sequence) / len(word)` tries. Counting runs of matches greedily from each start would be wrong for overlapping cases such as `aaaba`, because a run can start in the middle of an earlier failed run; the substring check avoids that trap.

## Steps

1. Set `k = 0` and `rep = word`.
2. While `rep` occurs in `sequence`: increment `k` and append `word` to `rep`.
3. Return `k`.

## Complexity

- **Time:** O((n / m) * n * m) in the worst case with naive substring search; at most 100 characters here, so it is tiny.
- **Space:** O(n) for the repeated string.
