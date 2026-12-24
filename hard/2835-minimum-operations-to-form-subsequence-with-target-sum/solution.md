# 2835. Minimum Operations to Form Subsequence With Target Sum

**Difficulty:** Hard · **Tags:** Array, Greedy, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-form-subsequence-with-target-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array holds powers of two. One operation takes an element greater than 1 and replaces it with two copies of its half. Find the fewest operations after which some subsequence adds up to `target`, or `-1` if that can never happen.

## Idea

Splitting never changes the total, and order is irrelevant for a sum, so the array is just a multiset of powers. If the total is below `target` the answer is `-1`; otherwise it is always possible (keep splitting everything into 1s).

Walk through the bits of `target` from the lowest. Keep `cnt[i]` = how many copies of `2^i` are available for bit `i` and above.

- If bit `i` of `target` is set and `cnt[i] > 0`, use one copy for free.
- If it is set and `cnt[i] = 0`, no combination of smaller pieces can make `2^i` (the smaller pieces were already pooled upward, see below), so we must break a larger power. Breaking the smallest available `2^j` (j > i) down to `2^i` costs `j − i` operations and leaves one spare copy of each of `2^i, 2^(i+1), ..., 2^(j−1)`. Taking the smallest `j` is optimal: a bigger one would cost more and its extra pieces are no more useful.
- After handling bit `i`, any copies of `2^i` that are left are useless for bit `i` alone, but two of them together act as one `2^(i+1)`. So add `cnt[i] / 2` to `cnt[i+1]`. Pooling costs nothing, because we never need to merge physically: we only choose which pieces go into the subsequence.

## Steps

1. If `sum(nums) < target`, return `-1`.
2. Count how many times each power `2^i` appears.
3. For `i = 0, 1, ...`: if bit `i` of `target` is set, either consume one `2^i` or find the smallest `j > i` with a copy, add `j − i` to the answer, decrement `cnt[j]`, increment `cnt[i+1..j-1]` and keep one spare in `cnt[i]`. Then carry `cnt[i] / 2` into `cnt[i+1]`.
4. Return the operation count.

## Complexity

- **Time:** O(n + B²) with B ≈ 31 bits; in practice O(n).
- **Space:** O(B) for the counts.
