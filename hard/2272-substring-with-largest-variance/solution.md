# 2272. Substring With Largest Variance

**Difficulty:** Hard · **Tags:** Hash Table, String, Dynamic Programming, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/substring-with-largest-variance/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The variance of a string is the largest gap between the counts of two letters that both occur in it. Return the largest variance over all substrings of `s`.

## Idea

Fix the pair of letters up front: `a` is the one we want frequent, `b` the one we want rare. There are at most 26 · 25 ordered pairs. For a fixed pair, map `a` to +1, `b` to -1 and every other letter to 0; the variance of a substring for this pair is its sum, **but only if it contains at least one `b`** (a substring of only `a`s has variance 0, not its length). That is maximum-subarray (Kadane) with one extra constraint.

Handle the constraint with two running values for substrings ending at the current position:

- `any_end`: the best sum, the empty substring allowed (so never below 0);
- `with_b`: the best sum among substrings that contain a `b`.

On an `a`, both grow by 1. On a `b`, the best substring with a `b` ending here is "the best anything ending just before, or nothing, then this `b`": `with_b = max(any_end, 0) - 1`, and `any_end` does the same. Letters other than `a` and `b` change nothing and can be skipped. The answer is the largest `with_b` ever seen over all pairs.

## Steps

1. Collect the distinct letters of `s`.
2. For each ordered pair `(a, b)` with `a != b`: set `any_end = 0`, `with_b = -infinity`.
3. Scan `s`: on `a` add 1 to both; on `b` set both to `max(any_end, 0) - 1`; clamp `any_end` at 0; update the answer with `with_b`.
4. Return the best value (0 if none).

## Complexity

- **Time:** O(k² · n) where `k <= 26` is the number of distinct letters.
- **Space:** O(k).
