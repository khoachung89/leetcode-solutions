# 3522. Calculate Score After Performing Instructions

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/calculate-score-after-performing-instructions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A program is a list of `add` and `jump` instructions, each with a value. Starting at instruction 0 with score 0, an `add` adds its value to the score and moves to the next instruction, while a `jump` moves by its value. The run stops as soon as the position leaves the list or lands on an instruction that already ran. Return the final score.

## Idea

Just run the program. The only thing that could make it loop forever is revisiting an instruction, and the rules stop exactly there, so a boolean array of visited positions is enough. Every instruction runs at most once, which bounds the work.

## Steps

1. Keep `seen[i]`, `score = 0` and the position `i = 0`.
2. While `i` is inside the list and not seen: mark it, then either add `values[i]` and step to `i + 1`, or move to `i + values[i]`.
3. Return `score`.

The score can exceed 32 bits (up to about 10^10), so C# uses `long`.

## Complexity

- **Time:** O(n), each instruction runs at most once.
- **Space:** O(n) for the visited array.
