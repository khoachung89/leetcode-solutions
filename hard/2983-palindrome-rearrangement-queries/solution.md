# 2983. Palindrome Rearrangement Queries

**Difficulty:** Hard · **Tags:** Array, Hash Table, String, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/palindrome-rearrangement-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`s` has even length. Each query names a range in the first half and a range in the second half; you may reorder the letters inside both ranges freely. Answer independently for every query whether `s` can then become a palindrome.

## Idea

Fold the string: pair position `i` of the first half (`s1`) with position `i` of the reversed second half (`s2`). The string is a palindrome exactly when `s1 == s2`. The query ranges become `A = [a, b]` in `s1` and `B = [n-1-d, n-1-c]` in `s2`.

1. Every pair outside `A ∪ B` is fixed and must already match. A prefix count of mismatched pairs checks this in O(1) (inclusion-exclusion over A, B and their overlap).
2. Inside the ranges, compare letter multisets with prefix letter counts:
   - **disjoint:** `s1[A]` must have the same letters as `s2[A]`, and `s2[B]` the same as `s1[B]`;
   - **one contains the other:** compare the two strings' counts over the larger range;
   - **partial overlap** (say A starts first): `s1[A]` must first supply the fixed letters `s2[a .. start of B - 1]`, and `s2[B]` must supply the fixed letters `s1[end of A + 1 .. end of B]`. Both leftovers must be non-negative and equal, because they fill the shared part. The other order is symmetric.

## Steps

1. Build prefix letter counts for `s1` and `s2` and a prefix count of mismatched pairs.
2. For each query, map the second range into `s2` coordinates.
3. Reject if any mismatch lies outside both ranges.
4. Apply the case analysis above with O(26) count comparisons.

## Complexity

- **Time:** O(26 · (n + q)).
- **Space:** O(26 · n) for the prefix tables.
