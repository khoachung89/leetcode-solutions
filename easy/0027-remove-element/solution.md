# 27. Remove Element

**Difficulty:** Easy · **Tags:** Array, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/remove-element/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Delete every copy of a given value from an array in place and return how many values remain. The remaining values must sit in the first `k` slots; their order and whatever lies after them do not matter.

## Idea

Use two pointers moving in the same direction: a *read* pointer that visits every element and a *write* pointer `k` that marks where the next kept value goes. Every value that is not `val` is copied down to `k`, so the front of the array fills up with exactly the values we keep.

## Steps

1. Set `k = 0`.
2. For each element `x` of the array (the read pointer):
   - If `x != val`, write it to `nums[k]` and increase `k`.
3. Return `k`.

The write pointer never passes the read pointer, so we never overwrite a value we still need to read.

## Complexity

- **Time:** O(n), each element is read once.
- **Space:** O(1), the array is changed in place.
