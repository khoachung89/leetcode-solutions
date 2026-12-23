# 321. Create Maximum Number

**Difficulty:** Hard · **Tags:** Array, Two Pointers, Stack, Greedy, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/create-maximum-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two arrays of digits are given. Choose `k` digits in total from them, keeping the original order inside each array, so that the resulting `k`-digit number is as large as possible. Return its digits.

## Idea

The problem splits into three easier ones:

1. **How many digits come from each array?** Try every split `i` from `nums1` and `k - i` from `nums2` (only the splits both arrays can supply).
2. **Best `t` digits from one array:** a monotonic stack. Walk the array; while the top of the stack is smaller than the current digit and we may still drop digits, pop it. This is the "remove digits to get the largest number" greedy.
3. **Merge two picks into the largest sequence:** at each step take the front of the sequence whose *remaining suffix* is lexicographically larger. Comparing only the front digits fails on ties (`[6,7]` vs `[6,0,4]`): the suffix comparison looks past the tie to see which side unlocks a bigger digit sooner.

Keep the largest merged result over all splits.

## Steps

1. For `i` from `max(0, k - len(nums2))` to `min(k, len(nums1))`:
   1. `a = pick(nums1, i)`, `b = pick(nums2, k - i)` with the monotonic stack (`drop = len - t` pops allowed).
   2. Merge `a` and `b`, each time taking from the side with the larger remaining suffix.
   3. If the merge beats the best so far (lexicographically), keep it.
2. Return the best.

## Complexity

- **Time:** O(k · (m + n + k²)) in the worst case: up to k + 1 splits, each pick is linear and each merge compares suffixes (O(k) per step, O(k²) per merge). In practice merges are close to linear.
- **Space:** O(m + n + k) for the picks and the merged candidate.
