# 1432. Max Difference You Can Get From Changing an Integer

**Difficulty:** Medium · **Tags:** Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/max-difference-you-can-get-from-changing-an-integer/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Twice, independently, pick a digit of the number and replace every copy of it with some digit, never producing a leading zero (or zero). Maximize the difference between the two results.

## Idea

The two operations are independent, so the answer is (largest reachable value) minus (smallest reachable value). Both are found greedily from the most significant digit, because a higher position outweighs everything after it.

- **Largest:** the first digit from the left that is not `9` is the most valuable one to raise; turn every copy of it into `9`. If all digits are `9`, nothing helps.
- **Smallest:** the leading digit can drop at most to `1`. If it is not `1`, turn every copy of it into `1`. If it already is `1`, the leading digit must stay, so look further right for the first digit that is neither `0` nor `1` and turn every copy of it into `0`. That digit differs from the leading `1`, so no leading zero appears. Digits equal to `1` are skipped because replacing them would also hit the leading digit.

## Steps

1. Write the number as a string `s`.
2. `hi`: replace all copies of the first non-`9` digit with `9` (or keep `s`).
3. `lo`: if `s[0] != '1'`, replace all copies of `s[0]` with `1`; else replace all copies of the first digit after position 0 that is not `0` or `1` with `0` (or keep `s`).
4. Return `int(hi) - int(lo)`.

## Complexity

- **Time:** O(d), where d is the number of digits (at most 9).
- **Space:** O(d) for the strings.
