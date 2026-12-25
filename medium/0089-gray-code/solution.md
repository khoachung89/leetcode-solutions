# 89. Gray Code

**Difficulty:** Medium · **Tags:** Math, Backtracking, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/gray-code/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

List all `2^n` numbers that fit in `n` bits, starting from 0, in an order where each number differs from the next in exactly one bit. The last number must also differ from the first (0) in exactly one bit. Any order with these properties is accepted.

## Idea

The classic answer is the *reflected* binary Gray code. It can be built recursively: take the sequence for `n - 1` bits, then append the same sequence in reverse order with the top bit `2^(n-1)` switched on. Inside each half neighbours differ in one bit by induction; at the seam the two values are equal except for the new top bit; and the last value (`2^(n-1)`) differs from 0 only in that top bit.

That construction has a closed form: the `i`-th code is `i ^ (i >> 1)`. Going from `i` to `i + 1` flips a run of trailing bits of `i`, and XOR-ing with the shifted copy cancels all of them except one, so consecutive codes differ in a single bit.

## Steps

1. For `i` from `0` to `2^n - 1`, output `i ^ (i >> 1)`.

The mirror-and-prefix version gives the same list: start with `[0]`, and for each bit `b` from 0 to `n - 1` append the current list in reverse with `1 << b` added to every value.

## Complexity

- **Time:** O(2^n), one operation per output value.
- **Space:** O(1) extra besides the output.
