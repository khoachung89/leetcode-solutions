# 93. Restore IP Addresses

**Difficulty:** Medium · **Tags:** String, Backtracking · [Problem on LeetCode](https://leetcode.com/problems/restore-ip-addresses/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string of digits lost the dots of an IPv4 address. Return every way to put back three dots so that the result is a valid address: four numbers, each between 0 and 255, written without a leading zero (a single `0` is fine). Digits may not be added, removed or reordered. Any output order is accepted.

## Idea

An address is four parts of 1 to 3 digits, so there are at most 3^4 = 81 ways to cut the string. Backtracking tries each length for the next part and checks it on the spot:

- a part longer than one digit must not start with `0`;
- its value must be at most 255.

If a part fails either check, a longer part starting at the same place fails too, so the loop can stop early. A length check prunes the rest: with `k` parts still to place, between `k` and `3k` digits must remain. This also rejects strings shorter than 4 or longer than 12 immediately.

## Steps

1. `backtrack(start)` with a list `parts` of the parts chosen so far.
2. If four parts are placed, record `parts` joined by dots when the whole string is used, and return.
3. If the remaining digit count is outside `[k, 3k]` (`k` = parts still needed), return.
4. For lengths 1, 2, 3: take `piece = s[start : start + len]`; stop if it has a leading zero or exceeds 255; otherwise push it, recurse on `start + len`, pop.

## Complexity

- **Time:** O(1): at most 81 candidate splits, each of constant length (the input is useful only up to 12 digits).
- **Space:** O(1) besides the output.
