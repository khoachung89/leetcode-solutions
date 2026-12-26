# 1360. Number of Days Between Two Dates

**Difficulty:** Easy · **Tags:** Math, String · [Problem on LeetCode](https://leetcode.com/problems/number-of-days-between-two-dates/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given two valid dates written as `YYYY-MM-DD` (years from 1971 to 2100), return how many days apart they are.

## Idea

Instead of reasoning about two dates at once, map each date to a single number: the days elapsed since a fixed starting point (here 1971-01-01). The distance is then the absolute difference of the two numbers. The only subtle part is the leap-year rule: a year is leap if it is divisible by 4, except century years, which are leap only when divisible by 400 (so 2000 is leap and 2100 is not).

## Steps

1. Parse year, month and day.
2. Start from `day - 1`, add 365 or 366 for every full year from 1971 up to (not including) the year, then the lengths of the full months before the month, adding one day for February in a leap year.
3. Return `|count(date1) - count(date2)|`.

Using built-in date libraries also works, but writing the count by hand shows the logic and avoids time-zone surprises.

## Complexity

- **Time:** O(Y + 12) per date, with Y at most 130 years: effectively constant.
- **Space:** O(1).
