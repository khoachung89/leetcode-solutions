# 1108. Defanging an IP Address

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/defanging-an-ip-address/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a dotted IPv4 address, return the same text with every `.` written as `[.]`.

## Idea

Strings are immutable in all four languages, so build a new one: copy each character, writing `[.]` in place of a dot. Appending to a list (or a `StringBuilder`) and joining once keeps it linear; a library replace call does the same thing.

## Steps

1. Walk the characters.
2. Append `[.]` for a dot and the character itself otherwise.
3. Join and return.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the new string.
