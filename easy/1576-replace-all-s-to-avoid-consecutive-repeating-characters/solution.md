# 1576. Replace All ?'s to Avoid Consecutive Repeating Characters

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/replace-all-s-to-avoid-consecutive-repeating-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A lowercase string has some `'?'` marks. Turn every `'?'` into a lowercase letter so that no two neighbouring characters are equal, leaving the other characters alone. The fixed letters never clash with each other, and any valid result is accepted.

## Idea

A position has at most two neighbours, so at most two letters are forbidden there. Among `'a'`, `'b'`, `'c'` at least one is always free. Walk left to right: the left neighbour is already final (an original letter or one we just chose), and the right neighbour is either an original letter or a `'?'` that will itself avoid our choice later. So a local choice never has to be undone.

## Steps

1. Copy the string into a mutable array.
2. For each `'?'` at `i`, try `'a'`, `'b'`, `'c'` in turn and take the first that differs from `chars[i - 1]` (if any) and `chars[i + 1]` (if any).
3. Join the array and return it.

## Complexity

- **Time:** O(n), at most three tries per position.
- **Space:** O(n) for the character array (strings are immutable).

## Tests

Many answers are valid, so the tests use the `fillQuestionMarks` validator: same length, every non-`'?'` character kept, a lowercase letter at every `'?'`, and no equal neighbours.
