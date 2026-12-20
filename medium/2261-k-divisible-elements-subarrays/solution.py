from typing import List


class Solution:
    def countDistinct(self, nums: List[int], k: int, p: int) -> int:
        # A trie over subarrays: every new trie node is one new distinct subarray.
        root = {}
        count = 0
        for i in range(len(nums)):
            node = root
            divisible = 0
            for j in range(i, len(nums)):
                if nums[j] % p == 0:
                    divisible += 1
                    if divisible > k:
                        break
                child = node.get(nums[j])
                if child is None:
                    child = {}
                    node[nums[j]] = child
                    count += 1
                node = child
        return count
