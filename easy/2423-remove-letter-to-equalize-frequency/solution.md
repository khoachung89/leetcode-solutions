# 2423. Remove Letter To Equalize Frequency

**Difficulty:** Easy · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/remove-letter-to-equalize-frequency/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You must delete exactly one character from a lowercase word. Decide whether some choice of deletion leaves every remaining letter appearing the same number of times. A letter whose count drops to zero simply disappears and is not compared.

## Idea

Deleting one copy of a letter only changes that letter's count by one, and there are at most 26 distinct letters. So just try each letter: lower its count by one, collect the non-zero counts, and check whether they are all equal (a set of size at most 1). Restore the count and try the next.

Reasoning out the special cases by hand (all counts 1; one letter with count 1 and the rest equal; one letter one above the rest; a single distinct letter) is possible but easy to get wrong. Note that the deletion is mandatory: `"aabb"` cannot be left as it is.

## Steps

1. Count each letter.
2. For each letter `c` with a non-zero count: decrement it, build the set of non-zero counts, increment it back.
3. If that set has at most one element, return true.
4. Return false after all letters fail.

## Complexity

- **Time:** O(n + 26 * 26).
- **Space:** O(26).
