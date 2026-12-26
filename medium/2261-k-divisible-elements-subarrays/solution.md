# 2261. K Divisible Elements Subarrays

**Difficulty:** Medium · **Tags:** Array, Hash Table, Trie, Rolling Hash, Hash Function, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/k-divisible-elements-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count how many **different** non-empty subarrays (compared by their contents) contain at most `k` elements divisible by `p`.

## Idea

Enumerating subarrays is cheap here (n is at most 200), but storing each one as a tuple or string in a set costs O(n) per subarray, so O(n³) overall. A trie removes that factor.

Fix a start `i` and extend the end `j` one element at a time. Each extension is one step down a trie keyed by values, and the path from the root spells the subarray `nums[i..j]`. Two equal subarrays follow the same path, so a subarray is new exactly when its last step creates a new trie node. Counting created nodes counts distinct subarrays.

The divisibility rule only grows along an extension, so once the count of multiples of `p` passes `k`, stop extending that start.

## Steps

1. For each start `i`, begin at the trie root with `divisible = 0`.
2. For `j = i, i+1, ...`: if `nums[j] % p == 0`, increase `divisible`; stop if it exceeds `k`.
3. Move to the child for `nums[j]`, creating it (and adding 1 to the answer) if missing.
4. Return the number of created nodes.

## Complexity

- **Time:** O(n²) trie steps.
- **Space:** O(n²) trie nodes in the worst case.
