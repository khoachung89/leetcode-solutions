# 1025. Divisor Game

**Difficulty:** Easy · **Tags:** Math, Dynamic Programming, Brainteaser, Game Theory, Impartial Game · [Problem on LeetCode](https://leetcode.com/problems/divisor-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two players share a number `n`. On a turn a player picks a proper divisor `x` of the current number (`0 < x < n`, `n % x == 0`) and replaces the number with `n - x`; a player with no move loses. With both playing perfectly, does the first player win?

## Idea

A small win/lose table (state `k` wins if some move leads to a losing state) shows the pattern: even numbers win, odd numbers lose. The reason:

- From an even number, subtracting 1 (always a divisor) leaves an odd number.
- An odd number has only odd divisors, and odd minus odd is even, so from an odd number every move leaves an even number. And 1, which is odd, has no move at all.

So the player holding an even number can always hand back an odd one, and the opponent is forced to return an even one, until the opponent is stuck at 1.

## Steps

1. Return `n % 2 == 0`.

(A DP over `1..n` that marks a state winning if some divisor move reaches a losing state gives the same answer in O(n·√n); it is a good way to discover the pattern.)

## Complexity

- **Time:** O(1).
- **Space:** O(1).
