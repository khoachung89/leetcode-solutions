# 2437. Number of Valid Clock Times

**Difficulty:** Easy · **Tags:** String, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/number-of-valid-clock-times/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A 24-hour time `"hh:mm"` has some digits replaced by `?`. Count how many real times (00:00 to 23:59) can be obtained by filling in the question marks.

## Idea

The hour and the minute are filled in independently, so the answer is (number of hours that fit the hour pattern) times (number of minutes that fit the minute pattern). Instead of reasoning about cases such as "a `?` before 4 allows 0, 1 or 2", simply try all 24 hours and all 60 minutes and test each against its pattern. That is only 84 checks.

## Steps

1. A two-digit value matches a two-character pattern if each pattern character is `?` or equals the digit at that place.
2. Count the hours `0..23` (written with two digits) that match `time[0..1]`.
3. Count the minutes `0..59` that match `time[3..4]`.
4. Return the product.

## Complexity

- **Time:** O(1), 84 small checks.
- **Space:** O(1).
