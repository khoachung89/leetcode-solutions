# 166. Fraction to Recurring Decimal

**Difficulty:** Medium · **Tags:** Hash Table, Math, String · [Problem on LeetCode](https://leetcode.com/problems/fraction-to-recurring-decimal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write the value of an integer fraction as a decimal string. If the fractional digits repeat forever, put the repeating block in parentheses.

## Idea

Do the long division you learned at school. After the integer part, each step multiplies the remainder by 10, writes one digit (`r * 10 / d`) and keeps the new remainder (`r * 10 % d`). The next digit depends **only** on the current remainder, so as soon as a remainder comes back, everything from the digit it produced the first time will repeat. A hash map from remainder to the position of the digit it produced tells us exactly where to insert the opening parenthesis. There are fewer than `d` possible remainders, so the loop always ends.

Work with absolute values and add the sign separately (only when the result is not zero). Use 64-bit integers where the language needs it: `|-2^31|` does not fit in a 32-bit int.

## Steps

1. If the numerator is 0, return `"0"`.
2. Add `-` when exactly one of the two numbers is negative; continue with absolute values `n`, `d`.
3. Append `n / d`. If `r = n % d` is 0, return.
4. Append `.`; then, while `r != 0`:
   - If `r` was seen at position `p`, insert `(` at `p`, append `)` and stop.
   - Record `r -> current length`, append the digit `r * 10 / d`, set `r = r * 10 % d`.
5. Return the built string.

## Complexity

- **Time:** O(d) in the worst case, one step per distinct remainder (the cycle is at most `d - 1` digits long).
- **Space:** O(d) for the map and the digits.
