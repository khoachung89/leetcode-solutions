# 3245. Alternating Groups III

**Difficulty:** Hard · **Tags:** Array, Binary Indexed Tree, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/alternating-groups-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Tiles in a circle are red or blue. Answer two kinds of queries: count the contiguous groups of a given size whose colors alternate, and change the color of one tile.

## Idea

Call position `i` a break when tile `i` and tile `i+1` have the same color. Between two consecutive breaks lies a maximal alternating run; a run of length `L` contains `L - size + 1` groups of the asked size when `L >= size`. So the answer is `(sum of L) - (size - 1) * (count of runs)` over the runs with `L >= size`, and with no breaks at all every one of the `n` starting tiles works.

Two Fenwick trees indexed by run length keep the count and total length of runs, which answers a query with two suffix sums. A third Fenwick tree holds the break positions, so we can find the previous and next break around a position (with wrap-around) by prefix sums and a k-th search. Changing a tile only affects the breaks at `i - 1` and `i`; adding a break splits one run into two, and removing one merges two runs back.

## Steps

1. Mark all breaks and register the run between each pair of consecutive breaks.
2. For a count query: if there are no breaks return `n`; otherwise read the count and sum of runs of length at least `size` and return `sum - (size - 1) * count`.
3. For a color change: remove the breaks at `i - 1` and `i`, set the color, then add them back if they still are breaks.
4. Adding break `p` between breaks `q` and `r` replaces run `q..r` with `q..p` and `p..r`; removing does the reverse. The first break creates one run of length `n`.

## Complexity

- **Time:** O((n + q) log n).
- **Space:** O(n).
