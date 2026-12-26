# 1417. Reformat The String

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/reformat-the-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The input mixes lowercase letters and digits. Rearrange its characters so that no two letters and no two digits stand next to each other, or return an empty string when that cannot be done. Any valid arrangement is accepted.

## Idea

Only the type of each character matters, so split the string into a pile of letters and a pile of digits. In an alternating string the two types take turns, so their counts can differ by at most one; otherwise the answer is `""`. When they can alternate, the larger pile must start (and, if it has one extra, also end): write one character from the larger pile, then one from the smaller, and repeat.

## Steps

1. Collect the letters and the digits separately.
2. If their counts differ by more than 1, return `""`.
3. Call the larger pile `big` and the other `small`.
4. For each index `i` of `big`, append `big[i]`, then `small[i]` if it exists.
5. Return the joined string.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the two piles and the output.
