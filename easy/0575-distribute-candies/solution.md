# 575. Distribute Candies

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/distribute-candies/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Someone may eat exactly half of an even-sized pile of candies, each with a type. Find the largest number of different types she can end up with.

## Idea

Two independent caps apply: she eats only `n / 2` candies, so at most `n / 2` types; and she cannot eat more types than the pile holds. Both caps are reachable at the same time (take one candy of each type first, then fill up with anything), so the answer is the smaller of the two.

## Steps

1. Put all types in a hash set to count the distinct types `k`.
2. Return `min(k, n / 2)`.

## Complexity

- **Time:** O(n) to build the set.
- **Space:** O(n) for the set.
