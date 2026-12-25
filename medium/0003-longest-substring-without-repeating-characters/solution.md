# 3. Longest Substring Without Repeating Characters

**Difficulty:** Medium · **Tags:** Hash Table, String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/longest-substring-without-repeating-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the length of the longest contiguous piece of a string in which no character appears twice.

## Idea

Keep a window `[left, right]` that never contains a duplicate. Grow it one character at a time on the right. When the new character already appears inside the window, the window can only stay valid if its left edge jumps just past that earlier occurrence. Remembering the last index of every character makes that jump O(1), so each character is handled once.

## Steps

1. Keep a map `last` from character to the last index where it was seen, and `left = 0`.
2. For each index `right` with character `ch`:
   - If `ch` is in `last` and `last[ch] >= left`, the duplicate is inside the window: set `left = last[ch] + 1`.
   - Record `last[ch] = right`.
   - Update the answer with the window length `right - left + 1`.
3. Return the best length.

The check `last[ch] >= left` matters: an old occurrence that is already left of the window must not pull `left` backwards (think of `"abba"`).

## Complexity

- **Time:** O(n), each character is visited once.
- **Space:** O(k) for the map, where k is the number of distinct characters.
