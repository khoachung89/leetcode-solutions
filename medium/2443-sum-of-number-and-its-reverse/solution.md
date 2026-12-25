# 2443. Sum of Number and Its Reverse

**Difficulty:** Medium · **Tags:** Math, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/sum-of-number-and-its-reverse/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a non-negative integer `num`, decide whether some non-negative integer `k` satisfies `k + reverse(k) = num`, where `reverse` reads the digits backwards and drops leading zeros.

## Idea

`num` is at most `10^5`, so simply trying candidates is fast. We can even halve the range. If `k` works and `k < num / 2`, then `reverse(k) > num / 2`, and `reverse(k)` itself is another valid choice: its reverse is `k` when `k` has no trailing zero. If `k` ends in zeros, `reverse(k)` has fewer digits than `k`, so `reverse(k) <= k < num / 2` and the sum stays below `num`, which is impossible. So whenever a solution exists, one lies in `[num / 2, num]`. Scanning all of `[0, num]` is also fine; the halved range just does less work.

## Steps

1. For each `k` from `floor(num / 2)` to `num`:
   compute `reverse(k)` digit by digit; if `k + reverse(k) == num`, return true.
2. Return false.

## Complexity

- **Time:** O(num · log num), about 3 · 10^5 digit steps at most.
- **Space:** O(1).
