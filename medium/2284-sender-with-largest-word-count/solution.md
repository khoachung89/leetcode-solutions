# 2284. Sender With Largest Word Count

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/sender-with-largest-word-count/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Messages come paired with the names of their senders. Find the sender whose messages contain the most words in total; if several tie, return the name that is largest in plain character order (where every uppercase letter sorts before every lowercase one).

## Idea

Words are separated by exactly one space with no leading or trailing spaces, so a message has `spaces + 1` words; no splitting is needed. Accumulate these counts per sender in a hash map, then scan the map keeping the best sender by (count, name). The only trap is the tie-break: it is an ordinal (code point) comparison, so in C# use `string.CompareOrdinal` rather than the culture-aware default, which would order `"alice"` and `"Alice"` differently.

## Steps

1. For each message, count its spaces and add `spaces + 1` to its sender's total.
2. Scan the totals; replace the current best when a total is larger, or equal with a larger name.
3. Return the best name.

## Complexity

- **Time:** O(total characters + number of senders x name length).
- **Space:** O(number of distinct senders).
