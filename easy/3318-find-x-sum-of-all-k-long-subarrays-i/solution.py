from collections import Counter
from typing import List


class Solution:
    def findXSum(self, nums: List[int], k: int, x: int) -> List[int]:
        res = []
        for start in range(len(nums) - k + 1):
            freq = Counter(nums[start:start + k])
            # Most frequent first; on a tie the larger value wins.
            top = sorted(freq.items(), key=lambda p: (-p[1], -p[0]))[:x]
            res.append(sum(v * c for v, c in top))
        return res
