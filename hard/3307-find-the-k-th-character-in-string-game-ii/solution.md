# 3307. Find the K-th Character in String Game II

**Difficulty:** Hard · **Tags:** Math, Bit Manipulation, Recursion · [Problem on LeetCode](https://leetcode.com/problems/find-the-k-th-character-in-string-game-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Like the first version, the word starts as `"a"` and grows by appending a copy of itself, but now each round is given: type 0 appends an unchanged copy, type 1 appends a copy shifted one letter forward. Return the `k`-th letter; `k` can be as large as `10^14`.

## Idea

Round `i` doubles the word, so position `p = k - 1` (0-based) sits in the appended half of round `i` exactly when bit `i` of `p` is set. Walking down from the final word, each such round either copied the letter unchanged (type 0) or shifted it by one (type 1). So the answer is `'a'` shifted by the number of bits `i` of `k - 1` that are set **and** have `operations[i] == 1`. Only about 47 bits matter, so the word never has to be built.

## Steps

1. Let `x = k - 1`, `shifts = 0`.
2. For `i = 0, 1, ...` while `x > 0`: if the lowest bit of `x` is 1 and `operations[i] == 1`, add one to `shifts`; then halve `x`.
3. Return `'a'` shifted by `shifts` modulo 26. (JavaScript uses `% 2` and division because `k` exceeds 32 bits.)

## Complexity

- **Time:** O(log k).
- **Space:** O(1).
