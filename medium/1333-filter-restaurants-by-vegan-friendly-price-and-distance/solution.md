# 1333. Filter Restaurants by Vegan-Friendly, Price and Distance

**Difficulty:** Medium · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/filter-restaurants-by-vegan-friendly-price-and-distance/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each restaurant is `[id, rating, veganFriendly, price, distance]`. Keep those that pass three filters (vegan only when the vegan flag is set, price and distance not above the limits) and return their ids, highest rating first, ties broken by higher id first.

## Idea

This is a filter followed by a sort on a composite key. The only subtle point is the vegan filter: a flag of `0` means "no restriction", not "only non-vegan places".

## Steps

1. Keep restaurant `r` when `(veganFriendly == 0 or r[2] == 1)`, `r[3] <= maxPrice` and `r[4] <= maxDistance`.
2. Sort the kept ones by rating descending, then id descending.
3. Return their ids.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the kept list.
