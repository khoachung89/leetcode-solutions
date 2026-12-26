# 1169. Invalid Transactions

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/invalid-transactions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each transaction is a string `name,time,amount,city`. A transaction is suspicious if its amount is above 1000, or if the same person has another transaction in a different city at most 60 minutes apart (either direction). Return all suspicious transactions, in any order.

## Idea

The second rule only ever compares transactions of the same person, so group them by name and compare within each group. Work by index rather than by string: identical strings can appear several times and each copy must be reported.

## Steps

1. Parse every transaction into its four fields and add its index to `byName[name]`.
2. For each transaction: if `amount > 1000`, mark it.
3. Otherwise scan the other transactions of the same name; mark it if one has a different city and `|time difference| <= 60`.
4. Return the original strings of all marked indexes.

## Complexity

- **Time:** O(n * g), where g is the largest number of transactions under one name (O(n^2) in the worst case, fine for n up to 1000).
- **Space:** O(n) for the parsed fields and the groups.
