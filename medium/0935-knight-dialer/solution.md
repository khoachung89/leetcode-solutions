# 935. Knight Dialer

**Difficulty:** Medium · **Tags:** Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/knight-dialer/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A chess knight stands on a digit of a phone keypad and dials a number by jumping with knight moves, each landing digit being appended. Count the distinct numbers of length `n` that can be dialled, modulo 10^9 + 7.

## Idea

Where the knight can go next depends only on the digit it stands on, not on how it got there. So the count of numbers of length `k` ending on digit `d` is the sum of the counts of length `k - 1` over the digits that can jump to `d`. The jump table is fixed and symmetric (if `a` reaches `b`, `b` reaches `a`), and digit 5 has no moves at all.

## Steps

1. Write the jump list for each digit: 0→{4,6}, 1→{6,8}, 2→{7,9}, 3→{4,8}, 4→{0,3,9}, 5→{}, 6→{0,1,7}, 7→{2,6}, 8→{1,3}, 9→{2,4}.
2. Start with `ways[d] = 1` for every digit (length 1).
3. Repeat `n - 1` times: build `next` by adding `ways[d]` to `next[e]` for each jump `d → e`, modulo 10^9 + 7.
4. Return the sum of `ways` modulo 10^9 + 7.

## Complexity

- **Time:** O(n), each layer does a constant 20 additions.
- **Space:** O(1), two arrays of 10 counts.
