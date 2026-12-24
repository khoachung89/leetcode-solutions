# 2565. Subsequence With the Minimum Score

**Difficulty:** Hard · **Tags:** Two Pointers, String, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/subsequence-with-the-minimum-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We may delete characters from `t` so that what remains is a subsequence of `s`. The score is the span from the first to the last deleted position (0 if nothing is deleted). Find the smallest score.

## Idea

Only the first and last deleted positions matter for the score, so we might as well delete **everything** between them: deleting more never hurts the subsequence condition. The question becomes: remove one contiguous block `t[l..r]` of minimum length so that `t[0..l-1] + t[r+1..]` is a subsequence of `s`.

A prefix of `t` and a suffix of `t` can be matched independently as long as the prefix's match ends before the suffix's match starts in `s`. Greedy matching gives the best of both:

- matching `t[0..i]` from the left as early as possible ends at the smallest position `pre[i]`;
- matching `t[j..]` from the right as late as possible starts at the largest position `suf[j]`.

The kept parts are compatible exactly when `pre[i] < suf[j]`. As `i` grows, `pre[i]` grows, so the smallest valid `j` only moves right: a two-pointer sweep.

## Steps

1. Build `suf` from the right; `suf[m] = n`, and positions that cannot be matched stay `-1`. Let `k` be the smallest index with a valid `suf`. If `k = 0`, return 0.
2. Start with `best = k` (keep no prefix, delete `t[0..k-1]`).
3. Walk `i` over `t`, matching `t[i]` greedily in `s` at position `pos`. Stop when it cannot be matched.
4. Move `r` right (starting at least at `i + 1`) while `suf[r] <= pos`. Deleting `t[i+1..r-1]` costs `r - i - 1`; keep the minimum.

## Complexity

- **Time:** O(n + m): each pointer only moves forward.
- **Space:** O(m) for `suf`.
