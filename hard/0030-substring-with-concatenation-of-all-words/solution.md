# 30. Substring with Concatenation of All Words

**Difficulty:** Hard · **Tags:** Hash Table, String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/substring-with-concatenation-of-all-words/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

All the given words have the same length. Find every start index in `s` where a block of text is made of all the words glued together, each used exactly once, in any order. Return the indices in any order.

## Idea

A match has length `L * n` (word length times word count) and is made of `n` back-to-back chunks of length `L`. Checking every start position separately costs O(|s| · n · L).

Better: chunks starting at `offset, offset + L, offset + 2L, …` form one "track". Every match lies on exactly one of the `L` tracks (`offset = start % L`). Along one track, treat each length-`L` chunk as a single token and run a classic **sliding window over tokens**:

- `need` counts how many times each word must appear.
- `window` counts the words currently inside the window `[left, right]`.
- Grow the window one word on the right. If that word now appears more times than needed, shrink from the left until it does not.
- If the chunk is not a word at all, no match can include it, so empty the window and restart just after it.
- When the window holds exactly `n` words, `left` is an answer.

## Steps

1. Build `need` from `words`; let `L = len(words[0])`, `n = len(words)`.
2. For each `offset` in `0 .. L-1`:
   - `left = offset`, `count = 0`, `window` empty.
   - For `right = offset, offset + L, …` while a full chunk fits:
     - `w = s[right : right + L]`.
     - If `w` is not in `need`: clear the window, `count = 0`, `left = right + L`.
     - Else add `w`; while `window[w] > need[w]`, remove the chunk at `left` and move `left += L`.
     - If `count == n`: record `left`, then drop the leftmost chunk so the window can keep sliding.
3. Return all recorded indices.

## Complexity

- **Time:** O(L · (|s| / L) · L) = O(|s| · L): each of the `L` tracks has about `|s| / L` chunks, each chunk enters and leaves the window once, and cutting or hashing a chunk costs O(L).
- **Space:** O(n · L) for the two count maps.
