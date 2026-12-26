# 831. Masking Personal Information

**Difficulty:** Medium · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/masking-personal-information/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The input is either an email address or a phone number with some separator characters. Return it in a fixed masked form: for an email, lowercase with the name hidden except its first and last letters (always five stars in between); for a phone, only the last four digits shown, and the country code (if any) shown as stars.

## Idea

The `@` sign tells the two cases apart. After that it is pure formatting:

- **Email:** lowercase everything, then output the first character, `*****`, and everything from the last character of the name (just before `@`) to the end.
- **Phone:** keep only the digits. The last 10 are the local number, so the country code has `len(digits) - 10` digits (0 to 3). The output is `***-***-XXXX`, prefixed by `+`, that many stars and `-` when the country code is not empty.

## Steps

1. If `s` contains `@` at index `at`: lowercase `s` and return `s[0] + "*****" + s[at-1:]`.
2. Otherwise collect the digits of `s`.
3. Build `local = "***-***-" + last four digits`.
4. If there are exactly 10 digits return `local`; otherwise return `"+" + "*" * (count - 10) + "-" + local`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the result.
