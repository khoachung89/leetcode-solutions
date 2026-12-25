# 2453. Destroy Sequential Targets

**Difficulty:** Medium · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/destroy-sequential-targets/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Picking a seed value `s` from the array knocks out every target equal to `s + c * space` for some `c >= 0`. Choose the seed that knocks out the most targets; on a tie choose the smallest seed.

## Idea

Two targets can fall to the same seed only if they leave the same remainder modulo `space`. And within one remainder class, the smallest member, used as the seed, reaches all others in that class (they are all at or above it). So the number destroyed by seed `x` is simply the size of `x`'s remainder class. Count class sizes, then pick the smallest number whose class is largest.

## Steps

1. Count how many numbers fall into each remainder `x % space`.
2. Find the largest count.
3. Return the minimum `x` whose remainder has that count.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the counts.
