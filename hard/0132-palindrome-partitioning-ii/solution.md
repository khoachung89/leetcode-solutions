# 132. Palindrome Partitioning II

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/palindrome-partitioning-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split a string into pieces that are all palindromes, using as few cuts as possible, and return that smallest number of cuts.

## Idea

Unlike problem 131, only the best count is needed, so listing partitions is unnecessary: this is a DP over prefixes. Let `cuts[k]` be the fewest cuts for the first `k` characters. If the last piece of that prefix is the palindrome `s[l..k-1]`, the cost is `cuts[l] + 1`. Setting `cuts[0] = -1` makes a prefix that is a palindrome on its own cost 0 cuts.

Instead of asking, for every pair `(l, r)`, "is `s[l..r]` a palindrome?" (which needs an O(n^2) table), generate the palindromes directly: from each center, expand outward while the two ends match, once for odd lengths and once for even lengths. Every time `s[l..r]` is confirmed, relax `cuts[r + 1]` with `cuts[l] + 1`. Since `l` is always smaller than `r + 1` and centers are processed left to right, `cuts[l]` is already final when it is used: any palindrome ending before position `l` has its center before the current one.

This keeps the extra memory at O(n) while the time stays O(n^2).

## Steps

1. Set `cuts[k] = k - 1` for `k = 0..n` (cutting between every character, and -1 for the empty prefix).
2. For each center, for both the odd and even starting window, expand `l` left and `r` right while `s[l] == s[r]`, and set `cuts[r + 1] = min(cuts[r + 1], cuts[l] + 1)` at every step.
3. Return `cuts[n]`.

## Complexity

- **Time:** O(n^2), every center expands at most n steps.
- **Space:** O(n) for the `cuts` array.
