from collections import Counter
from typing import List


class Solution:
    def numOfPairs(self, nums: List[str], target: str) -> int:
        count = Counter(nums)
        pairs = 0
        for s in nums:
            if target.startswith(s):
                rest = target[len(s):]
                # partners are the other strings equal to the remaining suffix
                pairs += count[rest] - (1 if rest == s else 0)
        return pairs
