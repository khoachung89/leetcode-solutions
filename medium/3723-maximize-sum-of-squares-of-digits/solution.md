# 3723. Maximize Sum of Squares of Digits

**Difficulty:** Medium · **Tags:** Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximize-sum-of-squares-of-digits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among the numbers with exactly `num` digits whose digits add up to `sum`, find the one with the largest sum of squared digits (the largest number on ties). Return it as a string, or an empty string if no such number exists.

## Idea

Squaring rewards uneven splits: moving one unit from a smaller digit to a larger one (`a <= b`) changes the score by `2(b - a) + 2 > 0`. So the best digit multiset piles as much as possible into 9s, leaves one remainder digit, and fills the rest with 0s. Sorting those digits in descending order gives the largest number. It is impossible only when `sum > 9 * num` (the first digit is never 0 because `sum >= 1`).

## Steps

1. If `sum > 9 * num`, return `""`.
2. Write `sum // 9` nines, then the remainder `sum % 9` if it is not zero.
3. Pad with zeros up to `num` digits.

## Complexity

- **Time:** O(num) to build the string.
- **Space:** O(num) for the result.
