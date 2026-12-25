# 929. Unique Email Addresses

**Difficulty:** Easy · **Tags:** Array, Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/unique-email-addresses/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Mail servers ignore dots in the local part (before `@`) and everything from a `+` up to the `@`. Given a list of addresses, count how many different mailboxes actually receive mail. The domain part is taken as is.

## Idea

Turn every address into its canonical form and count distinct canonical forms with a hash set. Canonical form: split at `@`, cut the local part at the first `+`, delete its dots, and glue the untouched domain back on. The rules must not touch the domain: dots there are significant.

## Steps

1. For each address, split into `local` and `domain` at `@`.
2. Keep `local` up to the first `+`, then remove all `.`.
3. Insert `local + "@" + domain` into a set.
4. Return the set size.

## Complexity

- **Time:** O(total length of the addresses).
- **Space:** O(total length) for the set.
