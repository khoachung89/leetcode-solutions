# 791. Custom Sort String

**Difficulty:** Medium · **Tags:** Hash Table, String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/custom-sort-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`order` lists some distinct letters in a chosen order. Permute the string `s` so that its letters that appear in `order` follow that order; letters of `s` that `order` does not mention may go anywhere. Any such permutation is accepted.

## Idea

This is sorting with a different alphabet, and the alphabet is tiny (26 letters), so there is no need for a comparison sort with a custom key: count how many times each letter occurs in `s`, then write the letters out in the new order, each repeated by its count. The letters `order` skips are written at the end (any place would do).

## Steps

1. Count each letter of `s`.
2. For each letter of `order`, append it `count` times and set its count to 0.
3. Append every letter whose count is still positive, `count` times.

## Complexity

- **Time:** O(|order| + |s|).
- **Space:** O(alphabet) for the counts, plus the output.
