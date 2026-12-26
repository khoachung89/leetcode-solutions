# 1371. Find the Longest Substring Containing Vowels in Even Counts

**Difficulty:** Medium · **Tags:** Hash Table, String, Bit Manipulation, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/find-the-longest-substring-containing-vowels-in-even-counts/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the length of the longest substring in which each of the five vowels a, e, i, o, u occurs an even number of times (zero counts as even).

## Idea

Only the parity of each vowel count matters, so a prefix of the string can be summarised by a 5-bit mask: bit `j` is 1 when vowel `j` has appeared an odd number of times. Reading a vowel flips its bit (XOR); other letters leave the mask alone.

The substring between prefix lengths `i` and `j` has all vowel counts even exactly when the two prefix masks are equal (the parities cancel). So for each position we want the **earliest** earlier prefix with the same mask. There are only 32 masks, so an array `first[mask]` holds the first prefix length where each mask appeared; `first[0] = 0` covers the empty prefix. This is the same pattern as "longest subarray with sum 0" with XOR in place of addition.

## Steps

1. `first` = 32 entries of -1, `first[0] = 0`, `mask = 0`, `best = 0`.
2. For `i = 1..n`: flip the bit of `s[i-1]` if it is a vowel.
3. If `first[mask]` is unset, store `i`; otherwise `best = max(best, i - first[mask])`.
4. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(1) (32 entries).
