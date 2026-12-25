# 3458. Select K Disjoint Special Substrings

**Difficulty:** Medium · **Tags:** Hash Table, String, Dynamic Programming, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/select-k-disjoint-special-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A substring is special when none of its characters appear anywhere outside it, and it is not the whole string. Decide whether `k` pairwise disjoint special substrings can be chosen.

## Idea

Any special substring that starts at index `i` must contain every occurrence of `s[i]` and, recursively, every occurrence of every character inside it. So the smallest special substring starting at `first[c]` is found by stretching `end` to `last` of each character met; if some character inside first appears before the start, no special substring starts there. These at most 26 minimal intervals are enough: any special substring contains one of them, so replacing larger ones by minimal ones never hurts.

The minimal intervals either nest or are disjoint, and the question is just the maximum number of disjoint intervals: the classic greedy by right end. The interval covering the whole string is excluded.

## Steps

1. If `k == 0`, return `true`.
2. Record `first` and `last` of every character.
3. For each character `c`: `start = first[c]`, `end = last[c]`; scan `i` from `start` to `end`, failing if `first[s[i]] < start`, otherwise `end = max(end, last[s[i]])`.
4. Keep valid intervals other than `[0, n-1]`.
5. Sort by end and greedily count non-overlapping ones; return `count >= k`.

## Complexity

- **Time:** O(26 · n).
- **Space:** O(26).
