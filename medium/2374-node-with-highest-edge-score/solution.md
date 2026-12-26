# 2374. Node With Highest Edge Score

**Difficulty:** Medium · **Tags:** Hash Table, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/node-with-highest-edge-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every node `i` of a directed graph has exactly one outgoing edge, to `edges[i]`. A node's score is the sum of the labels of the nodes pointing at it. Return the node with the largest score, preferring the smallest label on a tie.

## Idea

There is no traversal to do: each edge `i -> edges[i]` simply adds `i` to the score of its target. One pass fills a score array, and a second pass picks the argmax, replacing the current best only on a strictly larger score so that ties stay with the smaller label.

The one trap is size: with up to `10^5` nodes all pointing at the same node, the score is about `5 · 10^9`, beyond a 32-bit integer. C# stores scores as `long`; JavaScript numbers are exact far past that.

## Steps

1. `score` = array of `n` zeros (64-bit).
2. For each `i`, add `i` to `score[edges[i]]`.
3. Scan `v` from 1 to `n - 1`; if `score[v] > score[best]`, set `best = v` (start with `best = 0`).
4. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the scores.
