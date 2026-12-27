# 2231. Largest Number After Digit Swaps by Parity

**Difficulty:** Easy · **Tags:** Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/largest-number-after-digit-swaps-by-parity/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We may swap any two digits of a positive integer as long as both are even or both are odd, as many times as we like. Return the biggest number reachable.

## Idea

Swaps within one parity class generate every permutation of that class, so the even digits can be arranged in any order over the positions that hold even digits, and the same for odd digits. The positions of each class never change. To make the number as large as possible, each class should place its largest digits in its leftmost positions: sort each class in descending order and refill its positions from left to right.

## Steps

1. Split the digits into evens and odds and sort each list in descending order.
2. Walk the original digits from left to right. At an even digit take the next value from the even list, at an odd digit the next value from the odd list.
3. Build the number from these values.

## Complexity

- **Time:** O(d log d) for d digits (at most 10), effectively constant.
- **Space:** O(d).
