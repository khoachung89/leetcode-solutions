# 2347. Best Poker Hand

**Difficulty:** Easy · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/best-poker-hand/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Five cards are given by rank and suit. Name the best of four simplified hands: `"Flush"` (all suits equal), `"Three of a Kind"` (three equal ranks), `"Pair"` (two equal ranks) or `"High Card"` (none of these).

## Idea

Check the hands from best to worst and return the first that fits. A flush only needs all suits to match the first one. For the rank hands, only the largest number of equal ranks matters: 3 or more (four or five of a kind still counts as three of a kind) gives `"Three of a Kind"`, exactly 2 gives `"Pair"`.

## Steps

1. If every suit equals the first suit, return `"Flush"`.
2. Count ranks and take the largest count `most`.
3. Return `"Three of a Kind"` if `most >= 3`, `"Pair"` if `most == 2`, otherwise `"High Card"`.

## Complexity

- **Time:** O(1): five cards.
- **Space:** O(1).
