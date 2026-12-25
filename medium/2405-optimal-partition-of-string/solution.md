# 2405. Optimal Partition of String

**Difficulty:** Medium · **Tags:** Hash Table, String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/optimal-partition-of-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut the string into the fewest contiguous pieces such that no letter repeats inside any piece, and return how many pieces that takes.

## Idea

Extend the current piece as far as possible and cut only when the next letter already appears in it. Cutting later never hurts: any valid split can be shifted so its first cut moves right up to this point without creating a repeat, so the greedy uses no more pieces than an optimal split. A 26-bit mask is enough to remember the letters of the current piece.

## Steps

1. Start with one piece and an empty mask.
2. For each letter, if its bit is already in the mask, start a new piece (count it, clear the mask).
3. Add the letter's bit to the mask.
4. Return the piece count.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
