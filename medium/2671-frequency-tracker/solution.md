# 2671. Frequency Tracker

**Difficulty:** Medium · **Tags:** Hash Table, Design · [Problem on LeetCode](https://leetcode.com/problems/frequency-tracker/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a container of numbers that supports adding a number, removing one copy of a number (doing nothing if it is absent), and asking whether some number is currently stored exactly `f` times.

## Idea

A single map `number -> count` makes `add` and `deleteOne` O(1), but answering "does any number have count `f`?" would mean scanning every count.

Turn the question around and also keep **counts of counts**: `freq[f]` = how many distinct numbers are stored exactly `f` times. Every change to one number moves it from count `old` to count `old ± 1`, so only two entries of `freq` change: decrement `freq[old]` and increment `freq[new]` (skipping count 0, which is not a stored frequency). The query is then a single lookup: `freq[f] > 0`.

The one trap is `deleteOne` on a number that is not stored: it must change nothing, otherwise counts would go negative and `freq` would be corrupted.

## Steps

1. Keep `count` (number -> copies) and `freq` (copies -> how many numbers).
2. A helper moves a number from `old` to `old + delta`: decrement `freq[old]` if `old > 0`, increment `freq[new]` if `new > 0`, store the new count.
3. `add(x)`: move by +1.
4. `deleteOne(x)`: if `count[x] > 0`, move by -1.
5. `hasFrequency(f)`: return `freq[f] > 0`.

## Complexity

- **Time:** O(1) average per operation.
- **Space:** O(k) for k distinct numbers ever added.
