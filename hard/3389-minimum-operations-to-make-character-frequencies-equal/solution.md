# 3389. Minimum Operations to Make Character Frequencies Equal

**Difficulty:** Hard · **Tags:** Hash Table, String, Dynamic Programming, Counting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-character-frequencies-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A lowercase string may be edited by deleting a character, inserting one, or changing a character into the next letter of the alphabet (never past `z`). Find the fewest edits after which every letter that occurs occurs the same number of times.

## Idea

Only the letter counts matter. Fix the common target frequency `t` (try every `t` from 1 to the largest count); then each letter must end at either 0 or `t`.

Without the change operation each letter costs `|count - goal|`. A change turns one surplus character of letter `i` into letter `i + 1` for one operation, where a delete plus an insert would cost two. Changing across two letters costs two, the same as delete plus insert, so only neighbouring letters matter, and a letter never both receives and gives (that would just be a two-step move).

So run a DP over the 26 letters with two states: the previous letter went to 0 or to `t`. Each state stores its total cost and the surplus it deleted (`count - goal` when positive). For the current letter with count `c` and goal `g`:

- if `c >= g`: cost `c - g` (deletes), surplus `c - g`;
- if `c < g`: we need `g - c` new characters; up to `surplus_prev` of them come from the previous letter's deleted surplus, each turning an already paid delete into a change, so the extra cost is `need - min(need, surplus_prev)`.

The answer is the smallest final state over all `t`.

## Steps

1. Count the letters.
2. For each `t` in `1 .. max count`, run the two-state DP over `a .. z` (before `a`, a "went to 0" state with cost 0 and no surplus).
3. Keep the minimum of the two final costs; return the minimum over all `t`.

## Complexity

- **Time:** O(26 · n) where n is the string length (at most n targets, 26 letters, constant work).
- **Space:** O(26).
