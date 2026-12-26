# 1154. Day of the Year

**Difficulty:** Easy · **Tags:** Math, String · [Problem on LeetCode](https://leetcode.com/problems/day-of-the-year/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a Gregorian date written as `YYYY-MM-DD`, return its position in the year, counting January 1st as day 1.

## Idea

The answer is the number of days in all full months before the given month, plus the day of the month. The only twist is February, which has 29 days in a leap year. The Gregorian rule: a year is a leap year if it is divisible by 4, except century years, which must also be divisible by 400 (so 2000 is a leap year, 1900 is not).

## Steps

1. Parse year, month and day from fixed positions in the string.
2. Start from the table of month lengths; set February to 29 if the year is a leap year.
3. Add the lengths of months `1 .. month - 1` to the day and return it.

## Complexity

- **Time:** O(1), at most 11 additions.
- **Space:** O(1).
