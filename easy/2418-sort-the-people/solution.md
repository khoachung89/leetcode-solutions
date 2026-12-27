# 2418. Sort the People

**Difficulty:** Easy · **Tags:** Array, Hash Table, String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/sort-the-people/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two parallel arrays give each person's name and height (all heights differ). Return the names ordered from tallest to shortest.

## Idea

The names must follow the order of the heights, so sort something that keeps the two arrays linked. Sorting the indexes `0..n-1` by height (descending) does that without building pairs; the names are then read in that index order. Names may repeat, which is why we sort indexes rather than look names up by value. Since heights are distinct, ties never happen and the order is unique.

## Steps

1. Make the index list `0..n-1`.
2. Sort it so that larger `heights[i]` comes first.
3. Return `names[i]` for each index in that order.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the index list.
