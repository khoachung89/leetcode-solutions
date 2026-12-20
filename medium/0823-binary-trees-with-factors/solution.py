from typing import List

MOD = 10**9 + 7


class Solution:
    def numFactoredBinaryTrees(self, arr: List[int]) -> int:
        arr = sorted(arr)
        ways = {}  # value -> number of trees rooted at that value
        for i, root in enumerate(arr):
            total = 1  # the single-node tree
            for j in range(i):
                left = arr[j]
                if root % left == 0:
                    right = root // left
                    if right in ways:  # both children must be in the array
                        total += ways[left] * ways[right]
            ways[root] = total % MOD
        return sum(ways.values()) % MOD
