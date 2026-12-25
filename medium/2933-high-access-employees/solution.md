# 2933. High-Access Employees

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/high-access-employees/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each record gives an employee's name and an access time within one day, written as four digits `HHMM`. An employee is high-access when three or more of their accesses fall inside some window shorter than one hour (two times exactly 60 minutes apart do not count as the same hour, and the day does not wrap around midnight). Return the names of all high-access employees in any order.

## Idea

Convert every time to minutes since midnight and group the minutes by name. After sorting one employee's times, if any three of them fit within less than 60 minutes, then three *consecutive* sorted times also do: the smallest and largest of the three bound the middle ones. So it is enough to check `ts[i + 2] - ts[i] < 60` for every `i`.

## Steps

1. Build a map `name -> list of minutes` (`HH * 60 + MM`).
2. For each name, sort its list and look for an index `i` with `ts[i + 2] - ts[i] < 60`.
3. Collect the names for which such an index exists.

## Complexity

- **Time:** O(n log n) for the sorts.
- **Space:** O(n) for the map.
