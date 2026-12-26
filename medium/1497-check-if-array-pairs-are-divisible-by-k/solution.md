# 1497. Check If Array Pairs Are Divisible by k

**Difficulty:** Medium · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/check-if-array-pairs-are-divisible-by-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array of even length must be split into pairs so that every pair's sum is a multiple of `k`. Decide whether such a split exists.

## Idea

Only remainders modulo `k` matter. A pair works exactly when its remainders add up to 0 or `k`. So a number with remainder `r` must be matched with one of remainder `k - r`: the counts of the two classes have to be equal. Two classes pair with themselves, remainder 0 and (for even `k`) remainder `k / 2`; their counts just need to be even. These conditions are also sufficient, since inside matching classes any pairing works.

Negative values need care: in JS, TS and C#, `%` keeps the sign, so normalise with `((x % k) + k) % k`.

## Steps

1. Count how many numbers fall into each remainder class `0..k-1`.
2. Class 0 must have an even count.
3. For `r = 1 .. k/2`: if `r == k - r`, its count must be even; otherwise `count[r]` must equal `count[k - r]`.
4. If every check holds, return true.

## Complexity

- **Time:** O(n + k).
- **Space:** O(k) for the counts.
