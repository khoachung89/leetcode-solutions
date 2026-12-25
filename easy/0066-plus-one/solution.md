# 66. Plus One

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/plus-one/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A non-negative integer is given as an array of its decimal digits, most significant first, with no leading zeros (except the number 0 itself). Add one to it and return the digits of the result.

## Idea

This is the last column of schoolbook addition. Walk from the rightmost digit leftwards:

- A digit below 9 just goes up by one and the carry stops, so we can return right away.
- A 9 turns into 0 and the carry moves one column left.

If the carry runs off the left end, every digit was 9 and is now 0, so the answer is a `1` followed by all those zeros, one digit longer than the input.

Converting the array to a built-in integer would overflow in most languages, since the array can be long; working digit by digit avoids that.

## Steps

1. For `i` from the last index down to 0:
   - If `digits[i] < 9`, increment it and return `digits`.
   - Otherwise set `digits[i] = 0`.
2. Return `[1]` followed by the (all-zero) digits.

## Complexity

- **Time:** O(n) in the worst case (all nines), O(1) typically.
- **Space:** O(1) extra, except the new array in the all-nines case.
