# 273. Integer to English Words

**Difficulty:** Hard · **Tags:** Math, String, Recursion · [Problem on LeetCode](https://leetcode.com/problems/integer-to-english-words/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Spell a non-negative 32-bit integer in English words, capitalised and separated by single spaces, without the word "and" (for example 105 reads "One Hundred Five").

## Idea

English reads large numbers in groups of three digits: each group is said the same way as a number below 1000, followed by a scale word ("Thousand", "Million", "Billion"). So the problem reduces to one small routine, spelling `1..999`, plus a loop that peels off groups from the right.

Spelling a number below 1000 has three layers: a hundreds digit ("Three Hundred"), then either a tens word ("Forty") plus a units word, or a single word for 10..19 ("Thirteen"), since those teens have their own names.

The pitfalls are all about spacing and empty parts: groups equal to zero must produce nothing (1,000,010 is "One Million Ten", not "One Million Thousand Ten"), and zero itself is the only input that says "Zero". Collecting words in a list and joining with a space at the end avoids stray spaces.

## Steps

1. If `num == 0`, return `"Zero"`.
2. Repeat while `num > 0`, with `scale` starting at 0:
   - `group = num % 1000`; if it is non-zero, spell it with the helper and append `SCALES[scale]` (empty for the lowest group), then put these words in front of the result;
   - `num /= 1000`, `scale += 1`.
3. Helper for `1..999`: emit `BELOW_20[n/100] + "Hundred"` if `n >= 100`; then `TENS[n/10]` if the rest is `>= 20`; then `BELOW_20[rest]` if anything is left.
4. Join the words with single spaces.

## Complexity

- **Time:** O(1): at most four groups of at most four words each (O(log n) in general).
- **Space:** O(1) for the same reason.
