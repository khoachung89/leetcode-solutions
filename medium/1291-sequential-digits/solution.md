# 1291. Sequential Digits

**Difficulty:** Medium · **Tags:** Enumeration · [Problem on LeetCode](https://leetcode.com/problems/sequential-digits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

List, in increasing order, every number in the range `[low, high]` whose digits go up by exactly one from left to right (like `4567`).

## Idea

Such a number is fully determined by its length and its first digit, and it is simply a contiguous piece of the string `"123456789"`. There are only 36 of them in total (lengths 2 to 9), so we can generate the candidates directly instead of scanning the range.

Generating by length first, then by starting digit, gives the numbers in increasing order: a shorter number is always smaller, and among numbers of the same length a later starting digit gives a larger number. So no sort is needed.

## Steps

1. For each length from the number of digits of `low` to the number of digits of `high`:
2. For each start position where a window of that length fits inside `"123456789"`, read the window as a number.
3. Keep it if it lies in `[low, high]`.
4. Return the collected list.

## Complexity

- **Time:** O(1): at most 36 candidates of at most 9 digits.
- **Space:** O(1) besides the output.
