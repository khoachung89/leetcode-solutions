# 3867. Sum of GCD of Formed Pairs

**Difficulty:** Medium · **Tags:** Array, Math, Two Pointers, Sorting, Simulation, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/sum-of-gcd-of-formed-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every index, take the GCD of the element with the largest element seen so far (itself included). Sort these values, pair the smallest with the largest, the second smallest with the second largest, and so on (a lone middle value is skipped), and return the sum of the GCDs of the pairs.

## Idea

The statement already describes the algorithm; the work is doing each step efficiently.

- The running maximum makes each prefix value O(log) to compute: one GCD per index, no need to rescan the prefix.
- After sorting, "smallest unpaired with largest unpaired" is two pointers moving inward from both ends, stopping when they meet (which skips the middle element for odd lengths).

The sum can reach about `5 · 10^4 · 10^9`, so it needs a 64-bit integer.

## Steps

1. Walk the array with a running maximum `mx`; record `gcd(x, mx)`.
2. Sort the recorded values.
3. With `i = 0`, `j = n - 1`, while `i < j` add `gcd(a[i], a[j])` and move both pointers inward.
4. Return the sum.

## Complexity

- **Time:** O(n log n) for the sort (the GCDs add O(n log V)).
- **Space:** O(n).
