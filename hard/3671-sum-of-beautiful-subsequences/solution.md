# 3671. Sum of Beautiful Subsequences

**Difficulty:** Hard · **Tags:** Array, Math, Binary Indexed Tree, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/sum-of-beautiful-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every non-empty strictly increasing subsequence contributes its GCD; add up these contributions over all such subsequences (equivalently, for each `g`, `g` times the number of increasing subsequences whose GCD is exactly `g`) and return the total modulo 10^9 + 7.

## Idea

Counting subsequences with GCD *exactly* `g` is hard, but counting those whose GCD is a *multiple* of `d` is easy: they are exactly the increasing subsequences of the elements divisible by `d`. For one `d` that is the classic "count increasing subsequences" problem, solved with a Fenwick tree indexed by value: the number ending at value `w` is `1 +` (sum over smaller values already seen).

Then turn "multiple of `d`" into "exactly `d`" by inclusion-exclusion from large to small: `exact[d] = cnt[d] - sum(exact[k*d] for k >= 2)`.

Every element is processed once per divisor of its value (at most about a hundred for values up to 7·10^4), so the total work stays small. Dividing the filtered values by `d` keeps each Fenwick tree of size `max / d`.

## Steps

1. Find the divisors of every distinct value.
2. For each divisor `d` of each element (in array order), append `value / d` to `seq[d]`.
3. For each `d` with a non-empty `seq[d]`, count its strictly increasing subsequences with a Fenwick tree of size `max / d`: for each `w`, `c = 1 + prefix(w - 1)`, add `c` at `w`, and add `c` to `cnt[d]`.
4. For `d` from `max` down to 1: `exact[d] = cnt[d] - sum of exact[multiples of d above d]`, and add `d * exact[d]` to the answer (all modulo 10^9 + 7).

## Complexity

- **Time:** O(n · D · log M + M log M), where D is the largest number of divisors of a value and M the maximum value.
- **Space:** O(n · D + M).
