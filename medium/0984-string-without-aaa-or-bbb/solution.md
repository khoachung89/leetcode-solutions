# 984. String Without AAA or BBB

**Difficulty:** Medium · **Tags:** String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/string-without-aaa-or-bbb/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build any string with exactly `a` letters `'a'` and `b` letters `'b'` that never has three equal letters in a row. The inputs always allow such a string.

## Idea

The danger is the letter with more copies left: if we hold it back too long, it piles up at the end and has to form a long run. So greedily write the letter with the larger remaining count. The only time that is forbidden is when the last two letters are already that letter; then write the other one, which breaks the run. Writing the larger pile first keeps the two counts close, so whenever we are forced to switch, the other letter is still available (the inputs guarantee the larger count is at most twice the smaller plus two).

## Steps

1. While letters remain:
   1. if the last two written letters are equal, write the other letter;
   2. otherwise write `'a'` if `a >= b`, else `'b'`;
   3. decrement the count of the letter written.
2. Return the string.

## Complexity

- **Time:** O(a + b).
- **Space:** O(a + b) for the output.
