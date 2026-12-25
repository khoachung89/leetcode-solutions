# 2568. Minimum Impossible OR

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation, Brainteaser · [Problem on LeetCode](https://leetcode.com/problems/minimum-impossible-or/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Taking the bitwise OR of any non-empty subsequence of the array gives a set of reachable values. Return the smallest positive integer that is not reachable.

## Idea
A power of two `2^k` has a single set bit. OR never clears bits, so the only way to obtain exactly `2^k` is to OR together numbers that are all subsets of that single bit, which means `2^k` itself must be in the array. Conversely, if every power of two up to `2^(k-1)` is present, every value below `2^k` can be built by OR-ing the right powers. So the answer is the smallest power of two missing from the array.

## Steps
1. Put the numbers in a hash set.
2. Start with `p = 1` and double it while `p` is in the set.
3. Return `p`.

## Complexity
- **Time:** O(n) to build the set, plus at most 31 lookups.
- **Space:** O(n) for the set.
