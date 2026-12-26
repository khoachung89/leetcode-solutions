# 3200. Maximum Height of a Triangle

**Difficulty:** Easy · **Tags:** Array, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/maximum-height-of-a-triangle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We have some red and some blue balls. Row `k` of a triangle holds `k` balls, all balls of a row share one colour, and neighbouring rows have different colours. Find the tallest triangle we can build.

## Idea

Once the colour of the first row is chosen, the whole colouring is fixed: rows 1, 3, 5, ... use one colour and rows 2, 4, 6, ... the other. So there are only two candidates. For each, add rows one at a time, taking `k` balls from the colour whose turn it is, and stop when that colour runs short. Taking the shorter row first never hurts, so the greedy build is optimal for a fixed starting colour. The counts are tiny (heights stay around 20), so simulation is enough.

## Steps

1. For (first, second) = (red, blue) and (blue, red): row `k` (1-based) takes `k` balls from `first` if `k` is odd, else from `second`; stop when that pile has fewer than `k` balls. The number of rows built is the height.
2. Return the larger of the two heights.

## Complexity

- **Time:** O(sqrt(red + blue)), the number of rows.
- **Space:** O(1).
