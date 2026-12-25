# 2400. Number of Ways to Reach a Position After Exactly k Steps

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-to-reach-a-position-after-exactly-k-steps/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Standing at `startPos` on an infinite number line, we move exactly `k` times, one unit left or right each time. Count the different move sequences that end at `endPos`, modulo 10^9 + 7.

## Idea

Only the number of right moves matters for where we finish. With `r` moves right and `k - r` left, we end at `startPos + r - (k - r)`, so we need `2r - k = d` where `d = endPos - startPos`. Taking `d` as the absolute distance (the problem is symmetric), `r = (k + d) / 2`, which only exists when `d <= k` and `k - d` is even. Every valid sequence is a choice of which `r` of the `k` moves go right, so the answer is the binomial coefficient `C(k, r)`.

With `k <= 1000`, one row of Pascal's triangle (`C(i, j) = C(i - 1, j) + C(i - 1, j - 1)`) computed in place gives `C(k, r)` with only additions modulo 10^9 + 7, no modular inverses needed and no overflow in any language.

## Steps

1. Let `d = |endPos - startPos|`. If `d > k` or `k - d` is odd, return 0.
2. Let `r = (k + d) / 2`.
3. Start with `row = [1, 0, ..., 0]` of length `r + 1`. For `i = 1..k`, update `row[j] += row[j - 1]` for `j` from `min(i, r)` down to 1, modulo 10^9 + 7.
4. Return `row[r]`.

## Complexity

- **Time:** O(k · r), at most about 10^6 additions.
- **Space:** O(r).
