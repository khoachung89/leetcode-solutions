# 2288. Apply Discount to Prices

**Difficulty:** Medium · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/apply-discount-to-prices/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A sentence contains words; a word counts as a price only if it is a `$` followed by one or more digits and nothing else. Reduce every price by a given percentage and print it with exactly two decimals, leaving all other words untouched.

## Idea

Two parts: recognising a price word, and formatting the new value without floating-point surprises.

- A word is a price when its first character is `$`, it has at least one more character, and every remaining character is a digit. Words like `$`, `$1a`, `5$` or `$10$` are not prices.
- The discounted price in **cents** is `price * (100 - discount)`, an exact integer: the original price is `price * 100` cents, and keeping `(100 - discount) / 100` of it cancels the hundred. So `cents / 100` is the whole part and `cents % 100` the two decimals, with no rounding at all. With at most 10 digits the value stays below about 10^12, safe in a 64-bit integer and in a JavaScript number.

## Steps

1. Split the sentence on single spaces.
2. For each word that is a price, compute `cents = price * (100 - discount)` and replace the word with `$` + `cents // 100` + `.` + `cents % 100` padded to two digits.
3. Join the words back with single spaces.

## Complexity

- **Time:** O(n) in the length of the sentence.
- **Space:** O(n) for the list of words and the result.
