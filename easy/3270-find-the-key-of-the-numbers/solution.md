# 3270. Find the Key of the Numbers

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/find-the-key-of-the-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Three positive numbers (at most four digits each) are written as four-digit strings with leading zeros. The key takes, at every digit position, the smallest of the three digits there; return the key as an integer (leading zeros dropped).

## Idea

No string padding is needed: reading digits from the ones place with `% 10` and `/ 10` gives zeros automatically once a number runs out of digits. Take the minimum of the three last digits, place it at the current power of ten, and move to the next digit, four times.

## Steps

1. `key = 0`, `place = 1`.
2. Four times: `key += min(num1 % 10, num2 % 10, num3 % 10) * place`; divide the three numbers by 10; `place *= 10`.
3. Return `key`.

## Complexity

- **Time:** O(1), four iterations.
- **Space:** O(1).
