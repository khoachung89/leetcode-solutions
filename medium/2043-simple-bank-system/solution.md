# 2043. Simple Bank System

**Difficulty:** Medium · **Tags:** Array, Hash Table, Design, Simulation · [Problem on LeetCode](https://leetcode.com/problems/simple-bank-system/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Implement a `Bank` class over a list of starting balances, where account numbers are 1-based. It supports transfer between two accounts, deposit and withdrawal; each operation returns whether it was valid (every account number exists and no balance would go negative) and changes nothing when it is not.

## Idea

The accounts are numbered densely from 1, so a plain array indexed by `account - 1` is the whole state. Each operation first checks everything that could make it invalid (account numbers in range, enough money in the paying account) and only then applies the change, so a rejected call never leaves a half-done transfer.

## Steps

1. Constructor: keep the balance array.
2. `valid(a)`: `1 <= a <= n`.
3. `transfer(a, b, money)`: both valid and `balance[a-1] >= money`, then subtract from `a`, add to `b`.
4. `deposit(a, money)`: `a` valid, then add.
5. `withdraw(a, money)`: `a` valid and enough money, then subtract.

Balances can reach about `10^12` and beyond after deposits, so C# uses `long`.

## Complexity

- **Time:** O(1) per operation.
- **Space:** O(n) for the balances.
