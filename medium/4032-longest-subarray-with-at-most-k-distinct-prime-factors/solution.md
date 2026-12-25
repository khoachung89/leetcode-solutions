# 4032. Longest Subarray With at Most K Distinct Prime Factors

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Sliding Window, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/longest-subarray-with-at-most-k-distinct-prime-factors/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Find the longest subarray whose elements together have at most `k` distinct prime factors.

## Idea
Adding elements can only grow the set of primes, so validity is monotone in the window: a sliding window works. Keep, for each prime, how many elements of the window contain it; the number of keys is the size of the prime set.

Factorise quickly with a smallest-prime-factor sieve up to `max(nums)`; each value below 10^5 has at most 6 distinct primes. Extend the window on the right, and while more than `k` primes are present, remove elements from the left, decrementing their primes and deleting primes whose count reaches 0. A single element with more than `k` primes empties the window, giving length 0 there.

## Steps
1. Build the SPF sieve and the distinct prime list of each element.
2. Add the right element's primes to the counter.
3. While the counter has more than `k` keys, remove the left element's primes and advance left.
4. Track the largest window length.

## Complexity
- **Time:** O(M log log M + n * w), with `M = max(nums)` and `w <= 6` primes per value.
- **Space:** O(M + n).
