# 2266. Count Number of Texts

**Difficulty:** Medium · **Tags:** Hash Table, Math, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-number-of-texts/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On an old phone keypad, a letter is typed by pressing its key one or more times (keys 7 and 9 hold four letters, the others three). Given the raw sequence of key presses, count how many different text messages could have produced it, modulo 10^9 + 7.

## Idea

Look at how the message ends. Its last letter was typed with the final `j` presses, all of the same key, where `j` is at most 3 (or 4 for keys 7 and 9). Removing them leaves a shorter press sequence whose count we already know. So `dp[i]` (ways to read the first `i` presses) is the sum of `dp[i - j]` over every valid `j` for which the last `j` presses are the same key. This is the "climbing stairs" recurrence, with the step size capped by both the key and the length of the current run.

## Steps

1. `dp[0] = 1` (the empty prefix is read one way).
2. For `i` from 1 to `n`, let `ch` be press `i - 1` and `limit` be 4 for `7`/`9`, else 3.
3. For `j = 1..limit`, stop as soon as press `i - j` is missing or differs from `ch`; otherwise add `dp[i - j]`.
4. Store the sum modulo 10^9 + 7 and return `dp[n]`.

## Complexity

- **Time:** O(n), at most four terms per position.
- **Space:** O(n) for the table (three or four rolling values would suffice).
