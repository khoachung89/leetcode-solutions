# 948. Bag of Tokens

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/bag-of-tokens/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You hold some power and a score of 0. Each token can be used once, either face up (spend its value in power, gain one point) or face down (lose one point, gain its value in power). Return the highest score you can reach.

## Idea

A point always costs or earns exactly one, regardless of the token. So buy points with the cheapest tokens and, when stuck, sell a point for the most expensive token, which gives the most power per point. Sort the tokens and work inward from both ends, remembering the best score seen, since selling temporarily lowers it.

## Steps

1. Sort the tokens; put `lo` at the start and `hi` at the end.
2. While `lo <= hi`:
   - if `power >= tokens[lo]`, play it face up (score + 1, record the best);
   - else if `score > 0` and `lo < hi`, play `tokens[hi]` face down (score - 1);
   - else stop.
3. Return the best score.

Selling when `lo == hi` would only give back power for a token you cannot use anymore, so it is skipped.

## Complexity

- **Time:** O(n log n) for the sort; the two-pointer pass is O(n).
- **Space:** O(n) for the sorted copy.
