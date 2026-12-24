# 3351. Sum of Good Subsequences

**Difficulty:** Hard · **Tags:** Array, Hash Table, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/sum-of-good-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A subsequence is good when every two neighbouring elements in it differ by exactly 1 (a single element is good). Add up the elements of every good subsequence, counting each subsequence separately, and return the total modulo 10^9 + 7.

## Idea

Build subsequences left to right, grouped by their last value. For each value `v` keep two numbers: `cnt[v]`, how many good subsequences end with `v`, and `sm[v]`, the total of all their elements. When `x` arrives it can start a new subsequence on its own, or extend any subsequence ending with `x - 1` or `x + 1`. So the new subsequences ending at this `x` number `c = 1 + cnt[x-1] + cnt[x+1]`, and their element total is `sm[x-1] + sm[x+1] + x * c` (the old totals carry over, and `x` is added once to each of the `c` new subsequences). Add both into `cnt[x]` and `sm[x]`. The answer is the sum of all `sm`.

## Steps

1. Start with empty maps `cnt` and `sm`.
2. For each `x`: compute `c` and `s` as above (mod 10^9 + 7), then `cnt[x] += c`, `sm[x] += s`.
3. Return the sum of every `sm[v]` modulo 10^9 + 7.

## Complexity

- **Time:** O(n).
- **Space:** O(number of distinct values).
