# 3849. Maximum Bitwise XOR After Rearrangement

**Difficulty:** Medium · **Tags:** String, Greedy, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/maximum-bitwise-xor-after-rearrangement/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
`s` is fixed and `t` may be shuffled freely. Return, as a binary string, the largest value of `s XOR t` you can get.

## Idea
Only the counts of ones and zeros in `t` matter. A higher bit outweighs all lower bits together, so go from the left and try to make each bit 1: under a `0` of `s` place a `1` of `t`, under a `1` place a `0`. If the needed digit is used up, the bit has to be 0 and we spend the other digit. Taking the best bit at each position never hurts later positions more than it gains, because of the place values.

## Steps
1. Count ones and zeros in `t`.
2. For each character of `s`, spend the opposite digit if any is left (output `1`), else spend the same digit (output `0`).
3. Return the built string.

## Complexity
- **Time:** O(n).
- **Space:** O(n) for the output.
