# 4053. Minimum Operations to Make Every Element Palindromic

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-every-element-palindromic/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
One operation adds 2 to or subtracts 2 from a single element. Find the fewest operations that turn every element into a positive palindromic number (each element may end at a different palindrome).

## Idea
Elements are independent, so the answer is a sum of per-element costs. Steps of 2 never change parity, so an element can only reach palindromes of its own parity, and the cost to reach palindrome `p` is `|x - p| / 2`. The best target is therefore the nearest same-parity palindrome, either just below or just above `x`.

There are only about 200,000 palindromes with up to 10 digits, and 10 digits are enough because a same-parity palindrome above any `x <= 10^9` exists among them (1000000001 for odd values, 2000000002 for even ones). A same-parity one below always exists too: 1 and 2 are palindromes. So we generate all of them once, sorted and split by parity, and binary search for each element.

A palindrome is generated from its first half: write the half, then append its reverse, dropping the middle digit for odd lengths. Iterating halves in increasing order within each length yields the palindromes already sorted.

## Steps
1. Once: generate every palindrome of 1 to 10 digits from its first half, and split them into an even list and an odd list (both sorted).
2. For each `x`: in the list of its parity, find the first palindrome `>= x` and the one before it.
3. Add `min(distance) / 2` to the total (64-bit).

## Complexity
- **Time:** O(P + n log P), where P is about 2 * 10^5 palindromes generated once.
- **Space:** O(P).
