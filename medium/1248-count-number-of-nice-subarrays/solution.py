from typing import List


class Solution:
    def numberOfSubarrays(self, nums: List[int], k: int) -> int:
        # seen[p] = how many prefixes contain exactly p odd numbers
        seen = [0] * (len(nums) + 1)
        seen[0] = 1
        odd = 0
        total = 0
        for x in nums:
            odd += x & 1
            if odd >= k:
                total += seen[odd - k]
            seen[odd] += 1
        return total
