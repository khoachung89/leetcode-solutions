# 3868. Minimum Cost to Equalize Arrays Using Swaps

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-equalize-arrays-using-swaps/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two arrays of the same length may be rearranged freely inside themselves, and for a cost of 1 the elements at one index can be exchanged between the arrays. Return the cheapest way to make the two arrays identical, or `-1` if it is impossible.

## Idea

Free swaps inside an array mean order never matters: only the multiset of each array counts, and "identical" means "same multiset". A paid swap moves one element from `nums1` to `nums2` and one element back, and thanks to the free rearrangements it can pair any element of `nums1` with any element of `nums2`.

- If some value occurs an odd number of times in total, it cannot be split evenly: return `-1`.
- Otherwise `nums1` must end with exactly half of each value's copies. If it currently holds `a_v` copies of a value with total `c_v`, it has a surplus of `a_v - c_v / 2` (positive) or a deficit. Surpluses in `nums1` add up to exactly the surpluses in `nums2`, since both arrays have the same length.
- Each paid swap can fix one surplus of `nums1` and one surplus of `nums2` at once (send a surplus copy over and bring a needed copy back), and it can never fix more than one of each. So the answer is the sum of the positive surpluses of `nums1`.

## Steps

1. Count each value in both arrays together and in `nums1` alone.
2. If any total count is odd, return `-1`.
3. Return the sum over values of `max(0, count1[v] - total[v] / 2)`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the counters.
