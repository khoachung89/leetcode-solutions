# 3234. Count the Number of Substrings With Dominant Ones

**Difficulty:** Medium · **Tags:** String, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-substrings-with-dominant-ones/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary substring is dominant when its number of ones is at least the square of its number of zeros. Count the dominant substrings.

## Idea

Checking all O(n^2) substrings is too slow for `n = 4 * 10^4`. The square is the key: a dominant substring with `z` zeros has at least `z^2` ones, so its length is at least `z^2 + z` and `z <= sqrt(n)` (about 200). So for every start `i`, enumerate `z = 0, 1, 2, ...` only while `z^2 + z` still fits.

For a fixed start and zero count `z`, the possible ends form one interval: from the `z`-th zero after `i` up to just before the `(z+1)`-th zero. Inside that interval the ones count is `length - z`, which grows with the end, so the condition `length >= z^2 + z` is a simple lower bound on the end. Each `(i, z)` pair contributes the size of an interval intersection in O(1).

## Steps

1. Store the positions of all zeros; keep `idx`, the first zero at or after the start `i` (it only moves forward).
2. For `z = 0`, every end before the next zero counts.
3. For `z >= 1`: the end must be in `[zeros[idx+z-1], zeros[idx+z] - 1]` (or `n - 1`) and at least `i + z^2 + z - 1`; add the size of that range.
4. Stop increasing `z` when zeros run out or `i + z^2 + z - 1 >= n`.

## Complexity

- **Time:** O(n sqrt(n)).
- **Space:** O(n) for the zero positions.
