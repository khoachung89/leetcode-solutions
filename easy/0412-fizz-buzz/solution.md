# 412. Fizz Buzz

**Difficulty:** Easy · **Tags:** Math, String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/fizz-buzz/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each number from 1 to `n`, output "Fizz" for multiples of 3, "Buzz" for multiples of 5, "FizzBuzz" for multiples of both, and the number itself otherwise.

## Idea

Build the label by concatenation: append "Fizz" when divisible by 3, then "Buzz" when divisible by 5. Multiples of 15 get both pieces automatically, so there is no separate case to order correctly. An empty label means the number is printed.

## Steps

1. For `i` from 1 to `n`, build `word` from the two divisibility checks.
2. Append `word` if it is non-empty, otherwise `i` as a string.

## Complexity

- **Time:** O(n).
- **Space:** O(1) besides the output.
