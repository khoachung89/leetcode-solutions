# 3747. Count Distinct Integers After Removing Zeros

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-distinct-integers-after-removing-zeros/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Take every integer from 1 to `n`, delete all `0` digits from its decimal form, and count how many different integers come out. `n` can be as large as about 10^15.

## Idea

- Every result has no zero digit and is not larger than the number it came from, so it is a zero-free number `<= n`.
- Every zero-free `y <= n` appears, because `y` itself maps to `y`.

So the answer is simply the count of zero-free numbers in `[1, n]`, a classic digit-counting task:

- all zero-free numbers with fewer digits than `n`: `9^1 + 9^2 + ... + 9^(L-1)`;
- with exactly `L` digits, walk the digits of `n` from the left. At digit `c`, the numbers that keep the prefix so far and put a smaller non-zero digit here number `(c - 1) * 9^(remaining digits)`. If `c` is `0`, no zero-free number can keep this prefix, so stop. If the walk finishes, `n` itself counts as well.

## Steps

1. Precompute powers of 9.
2. Add the counts for shorter lengths.
3. Walk the digits of `n` as above, stopping at the first zero.
4. Add 1 for `n` if it had no zero.

## Complexity

- **Time:** O(log n).
- **Space:** O(log n).
