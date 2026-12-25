# 2967. Minimum Cost to Make Array Equalindromic

**Difficulty:** Medium · **Tags:** Array, Math, Binary Search, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-make-array-equalindromic/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Change every element of an array to one common value `y`, where `y` must be a palindromic positive integer below 10^9. Changing `x` to `y` costs `|x - y|`. Find the smallest total cost.

## Idea

Without the palindrome rule this is the classic "sum of absolute deviations", minimised by the median. More than that, the cost `f(y) = sum |x - y|` is convex: it falls until the median and rises after it. So among palindromes, the best one is either the largest palindrome not above the median or the smallest palindrome not below it; anything further out on either side costs at least as much.

Palindromes are dense enough (below 10^9 the gap between consecutive ones is around 10^4 at most) that stepping one by one from the median and testing each number is fast.

## Steps

1. Sort and take the median `m = arr[n / 2]`.
2. Step down from `m` to the first palindrome `lo`, and up from `m` to the first palindrome `hi`.
3. Return `min(cost(lo), cost(hi))` where `cost(y) = sum |x - y|`.

If the median is 10^9 itself, `hi` overshoots the limit, but `lo = 999999999` is never worse, so the minimum is still right.

## Complexity

- **Time:** O(n log n + G * d), with G the palindrome gap and d the digit count.
- **Space:** O(n) for the sorted copy.
