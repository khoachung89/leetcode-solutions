# 2193. Minimum Number of Moves to Make Palindrome

**Difficulty:** Hard · **Tags:** Two Pointers, String, Greedy, Binary Indexed Tree · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-moves-to-make-palindrome/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string of lowercase letters can always be rearranged into a palindrome. Count the fewest swaps of neighbouring characters needed to turn it into one.

## Idea

Work from the outside in. The leftmost character `c = s[left]` must end up paired with some copy of `c` at the right end. The greedy choice is to keep `s[left]` where it is and pull the **closest-to-the-right copy** of `c` out to position `right`; that costs `right - k` adjacent swaps, where `k` is that copy's index. Then the outer pair is finished and the problem shrinks to `left + 1 .. right - 1`.

Why is this optimal? Fixing the outer pair with the left character and its rightmost twin never crosses two characters that would need to be crossed back later: any other choice of pair for the ends would have to drag both of its characters past everything this choice drags past, so it cannot be cheaper (the classic exchange argument for this problem).

One special case: if the only copy of `s[left]` is `s[left]` itself, it is the odd letter that belongs in the middle. Swap it one step to the right (one move) and retry; the next character becomes the new candidate for the outer pair, and the odd letter keeps drifting inward until it reaches the centre.

With n ≤ 2000, the O(n²) simulation is fast enough; a Binary Indexed Tree can count the moves in O(n log n) for larger inputs.

## Steps

1. Put the characters in a mutable array; set `left = 0`, `right = n - 1`, `moves = 0`.
2. While `left < right`: scan `k` from `right` down to the first index with `chars[k] == chars[left]`.
3. If `k == left`, swap `chars[left]` with `chars[left + 1]`, add 1, and repeat without moving the pointers.
4. Otherwise shift `chars[k]` to `right` with adjacent swaps, add `right - k`, then `left++`, `right--`.
5. Return `moves`.

## Complexity

- **Time:** O(n²): each outer pair costs at most one O(n) scan and one O(n) shift.
- **Space:** O(n) for the character array.
