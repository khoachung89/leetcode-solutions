# 771. Jewels and Stones

**Difficulty:** Easy · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/jewels-and-stones/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One string lists the characters that count as jewels; another lists the stones you hold, one character per stone. Count how many of your stones are jewels. Letters are case-sensitive.

## Idea

Each stone needs one question: "is this character a jewel kind?". Putting the jewel kinds in a hash set makes that question O(1), so the stones are counted in one pass.

## Steps

1. Put every character of `jewels` in a set.
2. Walk `stones` and count the characters found in the set.
3. Return the count.

## Complexity

- **Time:** O(j + s) for building the set and scanning the stones.
- **Space:** O(j) for the set (at most 52 letters).
