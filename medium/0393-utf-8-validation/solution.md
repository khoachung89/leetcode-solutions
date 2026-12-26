# 393. UTF-8 Validation

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/utf-8-validation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each integer is one byte (only its low 8 bits count). Decide whether the byte sequence is valid UTF-8, where a character is 1 to 4 bytes long and its length is encoded in the leading bits of its first byte.

## Idea

Read the bytes as a tiny state machine whose state is "how many continuation bytes are still owed". A leading byte sets that number from its high bits:

| High bits | Meaning |
| --- | --- |
| `0xxxxxxx` | 1-byte character, owes 0 |
| `110xxxxx` | owes 1 |
| `1110xxxx` | owes 2 |
| `11110xxx` | owes 3 |
| `10xxxxxx` | continuation byte, only valid while something is owed |

Anything else (for example `11111xxx`) is invalid.

## Steps

1. `pending = 0`.
2. For each byte `b` (masked to 8 bits):
   - if `pending > 0`, require `b >> 6 == 0b10` and decrement `pending`;
   - otherwise classify `b` with the shifts above and set `pending`, or return false.
3. Return `pending == 0` (a truncated last character is invalid).

## Complexity

- **Time:** O(n).
- **Space:** O(1).
