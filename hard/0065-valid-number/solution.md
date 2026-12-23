# 65. Valid Number

**Difficulty:** Hard · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/valid-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a string is a well-formed decimal number in the usual programming-language sense: an optional sign, digits with at most one decimal point (and at least one digit somewhere), and optionally an `e` or `E` followed by an integer exponent that may carry its own sign. No other characters are allowed.

## Idea

The grammar is small enough that three flags capture everything we need while reading left to right:

- `seenDigit`: the current part (mantissa, or exponent once we are past `e`) has at least one digit.
- `seenDot`: a decimal point has appeared.
- `seenExp`: an `e`/`E` has appeared.

Each character is legal or not depending only on these flags and the character just before it:

| Character | Allowed when | Effect |
|---|---|---|
| digit | always | `seenDigit = true` |
| `+` / `-` | at position 0, or right after `e`/`E` | none |
| `e` / `E` | no exponent yet and the mantissa has a digit | `seenExp = true`, `seenDigit = false` |
| `.` | no dot yet and no exponent yet | `seenDot = true` |
| anything else | never | reject |

Resetting `seenDigit` at the exponent marker forces the exponent to contain digits, so `"1e"` and `"1e+"` fail. At the end the string is valid only if `seenDigit` is true, which also rejects `"."`, `"+"` and `""`-like fragments.

## Steps

1. Clear all three flags.
2. Read each character and apply the table above; return `false` on any violation.
3. Return `seenDigit`.

A deterministic finite automaton with explicit states (sign, integer, dot, fraction, exp, exp-sign, exp-digits) is the textbook alternative. It accepts the same language; the flags are just a compact encoding of those states.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
