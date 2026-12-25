# 2746. Decremental String Concatenation

**Difficulty:** Medium · **Tags:** Array, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/decremental-string-concatenation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We glue the words together one at a time, each new word going either after or before the string built so far. When the two touching ends have the same letter, that letter is kept only once. Find the shortest possible final string length.

## Idea

The only thing about the built string that matters for future joins is its first and its last letter: those are the only letters a new word can touch. So the state is a pair of letters (26 x 26 = 676 states), and for each state we keep the smallest length reachable. Each new word gives two transitions per state: append it (the ends `last(cur)` and `first(w)` meet) or prepend it (the ends `last(w)` and `first(cur)` meet).

## Steps

1. `dp[a][b]` = shortest length of a built string starting with `a` and ending with `b`; start with only the first word set.
2. For each next word `w` with first letter `f`, last letter `l` and length `n`, build a fresh table:
   - append: `dp[a][b] + n - (b == f)` goes to state `(a, l)`;
   - prepend: `dp[a][b] + n - (l == a)` goes to state `(f, b)`.
3. The answer is the minimum over the final table.

## Complexity

- **Time:** O(26² · n) for n words (plus reading the words).
- **Space:** O(26²).
