# 1220. Count Vowels Permutation

**Difficulty:** Hard · **Tags:** Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-vowels-permutation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the strings of length `n` built from the five lowercase vowels in which every adjacent pair obeys a fixed table of which vowel may come next (for example, after `'a'` only `'e'` is allowed). Return the count modulo 10^9 + 7.

## Idea

Whether a letter can be appended depends only on the last letter, so the state is "how many valid strings of the current length end in each vowel". The rules, read backwards, say which previous letters each vowel may follow:

- `a` follows `e`, `i` or `u`
- `e` follows `a` or `i`
- `i` follows `e` or `o`
- `o` follows `i`
- `u` follows `i` or `o`

Each new length is computed from the previous one with these five sums, so five counters are enough.

## Steps

1. Start with one string of length 1 ending in each vowel.
2. Repeat `n - 1` times: compute the five new counts from the old ones with the sums above, reducing modulo 10^9 + 7.
3. Return the sum of the five counts modulo 10^9 + 7.

## Complexity

- **Time:** O(n), constant work per length.
- **Space:** O(1).

(The transition is a fixed 5×5 matrix, so matrix exponentiation would give O(log n), which is not needed for the given limits.)
