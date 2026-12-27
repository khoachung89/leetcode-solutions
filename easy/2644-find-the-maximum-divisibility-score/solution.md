# 2644. Find the Maximum Divisibility Score

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/find-the-maximum-divisibility-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Give each candidate divisor a score equal to how many numbers of `nums` it divides evenly. Return the divisor with the highest score, choosing the smallest divisor when scores tie.

## Idea

Both lists are at most 1000 long, so counting every (divisor, number) pair directly is only a million modulo checks. The only care needed is the tie-break: compare scores first, then the divisor value. Starting the best score at -1 ensures a divisor is picked even when every score is 0.

## Steps

1. Keep `bestDiv` and `bestScore = -1`.
2. For each divisor `d`, count the numbers `x` with `x % d == 0`.
3. If the count is larger than `bestScore`, or equal and `d < bestDiv`, update both.
4. Return `bestDiv`.

## Complexity

- **Time:** O(n · k), for n numbers and k divisors.
- **Space:** O(1).
