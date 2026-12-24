# 3816. Lexicographically Smallest String After Deleting Duplicate Characters

**Difficulty:** Hard · **Tags:** Hash Table, String, Stack, Greedy, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/lexicographically-smallest-string-after-deleting-duplicate-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may repeatedly delete one occurrence of any letter that still appears at least twice. Return the lexicographically smallest string you can end with.

## Idea

The deletion rule just means: for every letter that appears, keep **at least one** of its occurrences, and delete any others you like. So the task is to choose a subsequence that keeps each letter at least once and is as small as possible.

This is a relative of "Remove Duplicate Letters" (LeetCode 316), where each letter is kept exactly once, and the same **monotonic stack** greedy works with two changes.

1. **While scanning.** For the next character `c`, a larger letter on top of the stack is better removed, since putting `c` earlier makes the string smaller. That is allowed as long as another copy of the top letter survives: either another copy is still in the stack, or one is still ahead in the input. Unlike 316, `c` is pushed even if a copy is already in the stack, because keeping extra copies of a small letter can help (`"aaccb"` gives `"aacb"`, which beats `"acb"`).
2. **At the end.** A proper prefix of a string is smaller than the string, so any trailing letter that still has another copy in the stack should be deleted. Repeat while the new top can also go.

The result was checked against an exhaustive search of every reachable string for thousands of random short inputs.

## Steps

1. Count the occurrences of each letter still ahead (`remaining`) and keep `inStack` counts.
2. For each character `c`: decrease `remaining[c]`; while the top `t > c` and `inStack[t] - 1 + remaining[t] >= 1`, pop it; push `c`.
3. Afterwards, while the top letter has `inStack > 1`, pop it.
4. Return the stack as a string.

## Complexity

- **Time:** O(n): each character is pushed and popped at most once.
- **Space:** O(n) for the stack.
