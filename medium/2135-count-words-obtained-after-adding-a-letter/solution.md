# 2135. Count Words Obtained After Adding a Letter

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Bit Manipulation, Sorting · [Problem on LeetCode](https://leetcode.com/problems/count-words-obtained-after-adding-a-letter/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are two lists of words made of distinct lowercase letters. A start word can be transformed by appending one letter it does not contain and then reordering its letters arbitrarily. Count how many target words can be produced from at least one start word (start words are not consumed).

## Idea

Since reordering is free and no letter repeats, a word is completely described by its **set of letters**, which fits in a 26-bit mask. The transformation adds exactly one new letter to the set. Instead of trying every start word with every possible added letter (26 options each), go backwards: for each target, remove each of its letters in turn and check whether the remaining set is a start mask. That is at most 26 hash lookups per target.

## Steps

1. Put the bitmask of every start word into a hash set.
2. For each target word, compute its mask `m`.
3. For each letter `c` of the target, test whether `m ^ (1 << c)` is in the set; if so, count the target and stop checking it.
4. Return the count.

## Complexity

- **Time:** O(total letters) to build masks plus O(26) lookups per target, so O(S + T) overall.
- **Space:** O(number of start words) for the set.
