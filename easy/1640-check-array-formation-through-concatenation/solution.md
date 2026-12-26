# 1640. Check Array Formation Through Concatenation

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/check-array-formation-through-concatenation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

All integers involved are distinct. Decide whether the target array can be produced by gluing the given pieces end to end in some order, without changing the order of values inside any piece.

## Idea

Since every value is distinct, the value at the current position of the target can start at most one piece. So there is never a choice: look up the piece whose first value matches, check that the whole piece matches the next stretch of the target, and jump past it. A missing piece or a mismatch means the answer is false.

## Steps

1. Map each piece's first value to the piece.
2. Walk the target with an index `i`. Look up `arr[i]`; if there is no piece, return false.
3. Compare the piece value by value with `arr[i..]`; on any mismatch return false, otherwise advance `i` by the piece's length.
4. Reaching the end means the target can be formed.

## Complexity

- **Time:** O(n), each target value is compared once.
- **Space:** O(p) for the map of pieces.
