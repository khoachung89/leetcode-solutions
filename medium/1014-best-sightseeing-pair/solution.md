# 1014. Best Sightseeing Pair

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/best-sightseeing-pair/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each spot has a value; the score of a pair `i < j` is `values[i] + values[j] + i - j`. Return the best score.

## Idea

Split the score into a part that depends only on the left spot and a part that depends only on the right spot: `(values[i] + i) + (values[j] - j)`. For a fixed `j`, the best partner is the left spot with the largest `values[i] + i`, which we can keep as a running maximum while scanning. That turns the O(n^2) search over pairs into one pass.

## Steps

1. Set `bestLeft = values[0] + 0` and `best = 0`.
2. For `j` from 1 to `n - 1`: update `best` with `bestLeft + values[j] - j`.
3. Then update `bestLeft` with `values[j] + j`, so `j` can be a left spot later.
4. Return `best`.

Updating `best` before `bestLeft` keeps `i < j`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
