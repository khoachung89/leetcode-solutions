# 3901. Good Subsequence Queries

**Difficulty:** Hard · **Tags:** Array, Math, Segment Tree, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/good-subsequence-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A non-empty subsequence is good when it is shorter than the whole array and the gcd of its elements is exactly `p`. After each point update of the array, decide whether a good subsequence exists, and count the updates after which one does.

## Idea

Only multiples of `p` can be in a good subsequence. Adding more multiples can only shrink the gcd toward `p`, so the best candidate is "all multiples of `p`": let `G` be their gcd and `cnt` their number.

- If `cnt = 0` or `G != p`, nothing works.
- If `cnt < n`, taking all multiples is good.
- If `cnt = n`, the whole array has gcd `p` but is too long. A good subsequence then exists exactly when leaving out a single element keeps the gcd at `p` (any shorter good subsequence sits inside such an `(n - 1)`-subset, whose gcd is then also `p`).

The last case is almost always true. Divide everything by `p`; suppose removing any one element makes the gcd `g_i > 1`. Different `g_i` are coprime (their common divisor would divide every element), and element `i` is divisible by every `g_j` with `j != i`, so it is at least the product of `n - 1` pairwise coprime numbers above 1, at least the product of the first `n - 1` primes. For `n >= 8` that is at least 510510, more than any value allowed. So for `n >= 8` the answer is yes, and for `n <= 7` we simply try every element to leave out.

A gcd segment tree over the array, with non-multiples stored as 0 (the gcd identity), keeps `G` current under point updates, and a counter tracks `cnt`.

## Steps

1. Build the segment tree and count the multiples of `p`.
2. For each query, update the counter and the leaf, recompute the path to the root.
3. Apply the case analysis above and count the queries that end with "yes".

## Complexity

- **Time:** O((n + q) log n · log V), plus O(n²) per query only when `n <= 7`.
- **Space:** O(n).
