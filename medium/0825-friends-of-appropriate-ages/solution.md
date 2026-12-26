# 825. Friends Of Appropriate Ages

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/friends-of-appropriate-ages/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each person has an age between 1 and 120. Person x sends a friend request to a different person y unless y is too young relative to x (age(y) <= age(x) / 2 + 7), older than x, or over 100 while x is under 100. Count all requests sent.

## Idea

Simplify the rule first. "Not older than x" already rules out y over 100 with x under 100, so the third condition never adds anything. What remains: x asks y exactly when `age(x) / 2 + 7 < age(y) <= age(x)`, which for integer ages is `floor(age(x) / 2) + 7 < age(y) <= age(x)`.

Whether x asks y depends only on the two ages, and ages take just 120 values, so count people per age instead of looking at pairs of people. With a prefix sum `prefix[a]` (people aged at most `a`), the number of people in x's window is `prefix[a] - prefix[floor(a / 2) + 7]`. Each person of age `a` asks everyone in that window except themselves, since their own age is always inside it when it is not empty.

The window is empty for ages below 15, because then `floor(a / 2) + 7 >= a`.

## Steps

1. Count people per age into `count[1..120]`.
2. Build `prefix[a] = count[1] + ... + count[a]`.
3. For every age `a` from 15 to 120 with `count[a] > 0`, add `count[a] * (prefix[a] - prefix[floor(a / 2) + 7] - 1)`.
4. Return the sum.

## Complexity

- **Time:** O(n + A) with A = 120 possible ages.
- **Space:** O(A) for the count and prefix arrays.
