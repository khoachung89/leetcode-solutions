# 1053. Previous Permutation With One Swap

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/previous-permutation-with-one-swap/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Using exactly one swap of two elements, produce the lexicographically largest array that is still strictly smaller than the given one. If no swap makes it smaller, return the array unchanged.

## Idea

A swap of positions `i < j` makes the array smaller only if `arr[i] > arr[j]`, and the result is decided at position `i`. To stay as large as possible, the change should happen as far to the right as we can, so `i` is the rightmost index that has some smaller value after it. That is exactly the rightmost descent `arr[i] > arr[i + 1]`: everything to its right is non-decreasing, so no later index has a smaller value behind it.

Next, position `i` should drop as little as possible, so it takes the **largest** value after it that is still smaller than `arr[i]`. If that value appears several times, swap with its **leftmost** copy: the bigger value `arr[i]` then lands as far left as possible, which keeps the array larger. Example: `[3, 1, 1, 3]` becomes `[1, 3, 1, 3]`, not `[1, 1, 3, 3]`.

## Steps

1. Scan from the right for the first `i` with `arr[i] > arr[i + 1]`; if none, return the array.
2. From the right end, move `j` left while `arr[j] >= arr[i]`. Because the suffix is sorted, this lands on the largest value below `arr[i]`.
3. Move `j` left while `arr[j - 1] == arr[j]` to reach the leftmost copy.
4. Swap `arr[i]` and `arr[j]` and return.

## Complexity

- **Time:** O(n).
- **Space:** O(1), the swap is done in place.
