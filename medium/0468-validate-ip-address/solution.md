# 468. Validate IP Address

**Difficulty:** Medium · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/validate-ip-address/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Classify a string as a valid IPv4 address (return `"IPv4"`), a valid IPv6 address (`"IPv6"`) or neither (`"Neither"`).

## Idea

There is no algorithmic trick; the task is to turn the format rules into a short, complete checklist and test every part against it. Split on the separator and keep empty pieces, so stray separators at either end or doubled separators show up as empty parts and fail.

- **IPv4:** exactly 4 parts separated by `.`; each part has 1 to 3 decimal digits, has no leading zero unless it is exactly `"0"`, and is at most 255.
- **IPv6:** exactly 8 parts separated by `:`; each part has 1 to 4 hexadecimal digits (either letter case). Leading zeros are allowed, and the `::` shorthand is not.

## Steps

1. Split on `.`. If there are 4 parts and each passes the IPv4 check, return `"IPv4"`.
2. Split on `:`. If there are 8 parts and each passes the IPv6 check, return `"IPv6"`.
3. Otherwise return `"Neither"`.

## Complexity

- **Time:** O(n) for string length n.
- **Space:** O(n) for the split parts.
