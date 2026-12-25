# 3913. Sort Vowels by Frequency

**Difficulty:** Medium · **Tags:** String, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/sort-vowels-by-frequency/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Leave consonants where they are and rewrite only the vowel positions, so that reading the vowels left to right gives the most frequent vowel first (all its copies), then the next, and so on; equal frequencies keep the order in which the vowels first appear in the string.

## Idea
Every copy of a vowel ends up next to its other copies, so the new vowel sequence is fully determined by an order on at most five distinct vowels: sort them by frequency (descending), breaking ties by first occurrence. Then walk the string again and drop the sorted sequence into the vowel slots one by one. Sorting five keys is constant work, so the whole thing is linear.

## Steps
1. One pass: count each vowel and remember its first index.
2. Sort the vowels that occur by `(-count, firstIndex)`.
3. Build the fill sequence: each vowel repeated `count` times, in that order.
4. Second pass: replace the `j`-th vowel position with the `j`-th character of the fill.

## Complexity
- **Time:** O(n).
- **Space:** O(n) for the output.
