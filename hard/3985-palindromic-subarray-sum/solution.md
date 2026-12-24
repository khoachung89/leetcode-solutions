# 3985. Palindromic Subarray Sum

**Difficulty:** Hard · **Tags:** Array, Binary Search, Hash Function, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/palindromic-subarray-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Find the largest sum of a contiguous piece of the array that reads the same forwards and backwards.

## Idea
All values are positive. So if a palindrome is centered at some point, extending it to the longest palindrome with the same center only adds positive values. The answer is therefore the best sum among the maximal palindromes, one per center (2n - 1 centers, odd and even lengths).

Manacher's algorithm finds the maximal palindrome radius at every center in linear time. Run it on the array with a separator (`-1`, which never equals a value) between neighbours, so odd and even centers are handled the same way. A radius `r` at position `i` of the separated array covers the original elements `(i - r) / 2` through `(i + r) / 2 - 1`; a prefix-sum array turns that into a sum in O(1).

## Steps
1. Build `t = [-1, a0, -1, a1, ..., -1]`.
2. Run Manacher: reuse the mirror radius inside the rightmost palindrome found so far, then expand.
3. Build prefix sums of `nums`.
4. For each position `i`, the sum is `prefix[(i + r) / 2] - prefix[(i - r) / 2]`; return the maximum (64-bit).

## Complexity
- **Time:** O(n), Manacher's amortised expansion.
- **Space:** O(n).
