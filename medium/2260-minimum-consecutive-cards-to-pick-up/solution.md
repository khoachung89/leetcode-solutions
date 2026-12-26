# 2260. Minimum Consecutive Cards to Pick Up

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the length of the shortest contiguous block of cards that contains two cards with the same value, or `-1` if no value repeats.

## Idea

A shortest such block starts and ends with the matching pair; anything outside the pair only makes it longer. And for a pair to be shortest, nothing equal to them can sit between them, so it is enough to look at each card together with the **previous** card of the same value. Remember the latest index of every value in a hash map; at index `i` holding `v`, the candidate length is `i - last[v] + 1`.

## Steps

1. Walk the cards, keeping `last[v]` = latest index of value `v`.
2. If `v` was seen before, update the answer with `i - last[v] + 1`.
3. Store `last[v] = i`.
4. Return the best length, or `-1` if none was found.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the map.
