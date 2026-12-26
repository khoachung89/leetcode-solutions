# 2038. Remove Colored Pieces if Both Neighbors are the Same Color

**Difficulty:** Medium · **Tags:** Math, String, Greedy, Game Theory · [Problem on LeetCode](https://leetcode.com/problems/remove-colored-pieces-if-both-neighbors-are-the-same-color/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A row of pieces is coloured `A` or `B`. Alice may remove an `A` whose two neighbours are both `A`; Bob does the same for `B`. They alternate, Alice first, and whoever cannot move loses. Decide whether Alice wins.

## Idea

The moves of the two players never interfere. Removing an inner `A` from a run of `A`s only shortens that run; it can never create or destroy a `BBB` pattern, because the run of `A`s between two `B` runs keeps at least its two border `A`s. So each player has a fixed budget of moves: a run of length `L` gives `max(0, L - 2)` moves, i.e. the number of positions whose two neighbours share its colour. Alice moves first, so she needs strictly more moves than Bob.

## Steps

1. Scan inner positions `i` (from 1 to n-2).
2. If `colors[i-1] == colors[i] == colors[i+1]`, add one to Alice's count for `A` or Bob's count for `B`.
3. Return `alice > bob`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
