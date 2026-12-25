# 3839. Number of Prefix Connected Groups

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/number-of-prefix-connected-groups/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Two words are linked when their first `k` letters are the same (words shorter than `k` take no part, and equal words still count separately). Count the groups of mutually linked words that have at least two members.

## Idea
"Same first `k` letters" is an equivalence relation, so the groups are simply the buckets of words keyed by their length-`k` prefix. Count each prefix with a hash map and count the buckets of size 2 or more.

## Steps
1. Skip words shorter than `k`.
2. Count `word[:k]` in a hash map.
3. Return the number of prefixes seen at least twice.

## Complexity
- **Time:** O(total length), each prefix is at most `k` characters.
- **Space:** O(number of distinct prefixes).
