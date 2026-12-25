# 3306. Count of Substrings Containing Every Vowel and K Consonants II

**Difficulty:** Medium · **Tags:** Hash Table, String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/count-of-substrings-containing-every-vowel-and-k-consonants-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the substrings that contain each of the five vowels at least once and exactly `k` consonants. The word can be long here, so the count needs 64-bit integers.

## Idea

"Exactly `k`" is awkward for a sliding window, but "at least `k`" is easy, because adding characters on the right never breaks it: if a window is valid, every longer window with the same right end is valid too. So

`exactly(k) = atLeast(k) - atLeast(k + 1)`.

For `atLeast(k)`, move the right end one step at a time and push the left end forward while the window still has all vowels and at least `k` consonants. When the loop stops, every start position before `left` gives a valid substring ending here, so add `left` to the total.

## Steps

1. Write `atLeast(k)`: keep counts of the five vowels, the number of distinct vowels present and the consonant count.
2. For each right end, add the character; then, while the window has all five vowels and at least `k` consonants, remove the leftmost character and advance `left`.
3. Add `left` to the total after each step.
4. Return `atLeast(k) - atLeast(k + 1)`.

## Complexity

- **Time:** O(n), each pointer moves at most `n` times in each of the two calls.
- **Space:** O(1), five counters.
