# 3302. Find the Lexicographically Smallest Valid Sequence

**Difficulty:** Medium · **Tags:** Two Pointers, String, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/find-the-lexicographically-smallest-valid-sequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick `len(word2)` increasing indexes of `word1` so that the letters there spell `word2` after changing at most one of them. Return the lexicographically smallest such index list, or an empty list if none exists.

## Idea

To be lexicographically smallest, each index should be as small as possible, chosen from left to right. A matching letter can always be taken at once: it costs nothing and leaves the change unused. A mismatching letter can be taken (spending the change) only if the rest of `word2` can still be matched exactly after it. Precompute `suf[i]`, the length of the longest suffix of `word2` that is a subsequence of `word1[i..]`, with a greedy scan from the right. Then using the change at `i` for `word2[j]` is safe exactly when `suf[i + 1] >= m - j - 1`. Taking the change at the first safe position gives a smaller index than any later choice.

## Steps

1. Scan `word1` from the right, matching `word2` from its end greedily; `suf[i]` is how many letters of `word2`'s tail are matched within `word1[i..]`.
2. Scan from the left with `j = 0` and `used = false`. If `word1[i] == word2[j]`, take `i`.
3. Else, if the change is unused and `suf[i + 1] >= m - j - 1`, take `i` and mark the change used.
4. Stop when `j == m`; return the indexes if all of `word2` was placed, else `[]`.

## Complexity

- **Time:** O(n).
- **Space:** O(n).
