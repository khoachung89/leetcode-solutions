# 2157. Groups of Strings

**Difficulty:** Hard · **Tags:** Array, Hash Table, String, Bit Manipulation, Union-Find · [Problem on LeetCode](https://leetcode.com/problems/groups-of-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each word is treated as a set of distinct letters. Two words are linked when one set can become the other by adding one letter, deleting one letter, or swapping one letter for another (possibly the same one). Linked words form groups transitively. Return how many groups there are and the size of the largest.

## Idea

Only the letter set matters, so each word becomes a 26-bit mask, and words with equal masks are one node with a multiplicity. Comparing every pair is O(n^2); instead generate each node's neighbours from its mask:

- **Add / delete:** clearing one set bit of `m` gives a smaller mask; if that mask is a word, link them (adding is the same link seen from the other side).
- **Replace:** two masks differ by one swapped letter exactly when removing one letter from each gives the same mask. So use "mask with one bit removed" as a meeting key: the first node producing a key owns it, and every later node producing the same key is unioned with it.

Union-find collects the groups; group size is the sum of the multiplicities of its masks.

## Steps

1. Convert words to masks and count each distinct mask.
2. Give each distinct mask an index and a union-find slot.
3. For each mask and each set bit `b`, let `s = m ^ b`:
   - if `s` is a word mask, union with it;
   - if `s` is already a key in `removed`, union with its owner, otherwise store the current node there.
4. Sum the multiplicities per root; return the number of roots and the largest sum.

## Complexity

- **Time:** O(n · 26 · α(n)), plus reading the words.
- **Space:** O(n · 26) for the meeting keys.
