# 1418. Display Table of Food Orders in a Restaurant

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Sorting, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/display-table-of-food-orders-in-a-restaurant/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a list of orders (customer, table number, dish), build a summary grid: a header row with `"Table"` followed by every dish name in alphabetical order, then one row per table, ordered by table number, holding how many of each dish that table ordered (all values as strings).

## Idea

This is a group-by-and-pivot. One pass fills a map `table -> (dish -> count)` and collects the set of dish names. The only traps are the two sort orders: dishes sort as strings by character code, while tables must sort as **numbers** (`"10"` comes after `"3"`), so convert the table to an integer before using it as a key. The customer name plays no part.

## Steps

1. For each order, add the dish to a set and increment `counts[int(table)][dish]`.
2. Sort the dishes (ordinal string order); the header is `["Table"] + dishes`.
3. For each table in increasing numeric order, emit `[str(table)]` followed by the count of each dish in header order (0 when absent).

## Complexity

- **Time:** O(N + D log D + T log T + T · D), for `N` orders, `D` dishes and `T` tables.
- **Space:** O(T · D) for the counts and the output.
