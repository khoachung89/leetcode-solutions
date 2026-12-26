# 1405. Longest Happy String

**Difficulty:** Medium · **Tags:** String, Greedy, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/longest-happy-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Using at most `a` copies of `'a'`, `b` of `'b'` and `c` of `'c'`, build the longest possible string in which no letter appears three times in a row. Any longest string is accepted; an empty string is fine when nothing can be built.

## Idea

The letter with the most copies left is the one that is hardest to place, so spend it as early as possible: at every step write the most plentiful letter. The only thing that stops us is the rule itself; if the last two letters already equal that letter, write the second most plentiful one instead (it acts as a separator and lets the big pile continue next step). When neither can be written (the fallback has no copies left), the string cannot grow any further and we stop.

Why this is optimal: with counts sorted `x >= y >= z`, every letter fits unless `x > 2·(y + z + 1)`. In that case the `y + z` other letters split the string into `y + z + 1` gaps that each hold at most two copies of the big letter, and the greedy fills exactly that: it writes two big letters, then one separator, again and again.

## Steps

1. Keep the remaining count of each letter.
2. Repeat: order the letters by remaining count, largest first.
3. Take the first letter with copies left that would not create a triple (it is the largest, or the next one when the last two characters equal the largest). Append it and decrement its count.
4. If no letter can be appended, return the string built so far.

## Complexity

- **Time:** O(a + b + c): each step appends one character and sorts only three counts.
- **Space:** O(a + b + c) for the output.
