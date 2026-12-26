# 1185. Day of the Week

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/day-of-the-week/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a date (day, month, year) between 1971 and 2100, return the English name of its weekday.

## Idea

Pick one date whose weekday we know, here 1 January 1971, a Friday. The weekday of any later date is that Friday shifted by the number of days in between, taken modulo 7. Counting those days only needs the Gregorian leap-year rule: divisible by 4, except centuries, unless divisible by 400 (so 2000 is a leap year and 2100 is not).

## Steps

1. Add 365 or 366 for every full year from 1971 up to the year before the given one.
2. Add the lengths of the months before the given month in the given year, with 29 days for February in a leap year.
3. Add `day - 1`.
4. With names indexed from Sunday = 0, Friday is index 5, so return `names[(5 + days) % 7]`.

(Zeller's congruence gives the weekday with a closed formula, but the counting version is easier to get right and is fast enough for this range.)

## Complexity

- **Time:** O(year - 1971 + 12), at most a few hundred steps.
- **Space:** O(1).
