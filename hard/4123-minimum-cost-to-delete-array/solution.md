# 4123. Minimum Cost to Delete Array

**Difficulty:** Hard · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-delete-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Repeatedly remove a contiguous block of at least two elements from the current array, paying the sum of the block's first and last element, until nothing is left. Find the minimum total payment (values may be negative).

## Idea
Look at which original elements ever pay. Every deletion pays for exactly its two end elements; the elements between them are free. The deleted groups cannot cross each other (a group's inner elements that belong to another group must vanish first, so that group lies entirely inside), so they form a nested, bracket-like structure.

- The first and last elements of the array can never be inside anyone's span, so they always pay.
- Any other set of paying elements works as long as their number is even: nest them as `(p1, pk)`, `(p2, pk-1)`, ... around the two ends. Delete the innermost pair first, each pair together with every free element between it and the next inner pair, and finish with the outermost pair. Every non-paying element lies inside some span, so it rides along for free.

So the answer is `nums[0] + nums[n-1]` plus the minimum sum of an even-sized subset of the interior. Take all negative interior values; if their count is odd, either drop the negative closest to zero or add the smallest non-negative value, whichever is cheaper.

## Steps
1. Start from `nums[0] + nums[n-1]`.
2. Over the interior, sum the negatives, count them, and remember the largest negative and the smallest non-negative value.
3. If the count is even, add the negative sum. If odd, add `min(negSum - largestNegative, negSum + smallestNonNegative)` (the second option only if such a value exists).

## Complexity
- **Time:** O(n).
- **Space:** O(1).
